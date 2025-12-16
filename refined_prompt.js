/**
 * Converts a string to camelCase format.
 * 
 * This function transforms various string formats into camelCase, where the first word
 * is lowercase and each subsequent word has its first letter capitalized with no separators.
 * 
 * @param {string} text - The input string to be converted. Can contain spaces, underscores,
 *                        hyphens, and alphanumeric characters.
 * 
 * @returns {string} The input string converted to camelCase format.
 * 
 * @throws {TypeError} When the input is not a string. Error message specifies the actual
 *                     type received.
 * @throws {Error} When the input is empty, contains only whitespace, or has no valid
 *                 alphanumeric characters. Each case provides a descriptive error message.
 * 
 * @example
 * // Basic conversions
 * toCamelCase('hello world');        // Returns: 'helloWorld'
 * toCamelCase('user_id');            // Returns: 'userId'
 * toCamelCase('SCREEN-NAME');        // Returns: 'screenName'
 * 
 * @example
 * // Error handling
 * try {
 *   toCamelCase('');                  // Throws Error: Input string cannot be empty
 * } catch (error) {
 *   console.error(error.message);
 * }
 * 
 * @see toDotCase
 */
function toCamelCase(text) {
  // Type validation
  if (typeof text !== 'string') {
    throw new TypeError(
      `Expected a string, but received ${typeof text}. Input must be a valid string.`
    );
  }

  // Empty string validation
  if (text.length === 0) {
    throw new Error('Input string cannot be empty. Please provide a non-empty string.');
  }

  // Trim whitespace
  const trimmedText = text.trim();

  if (trimmedText.length === 0) {
    throw new Error('Input string contains only whitespace. Please provide a string with valid characters.');
  }

  // Extract only alphanumeric characters and delimiters (spaces, underscores, hyphens)
  const cleanedText = trimmedText.replace(/[^\w\s\-]/g, '');

  if (cleanedText.length === 0) {
    throw new Error(
      'Input string contains no valid alphanumeric characters. ' +
      'Please provide a string with letters or numbers.'
    );
  }

  // Split by spaces, underscores, and hyphens
  const words = cleanedText
    .split(/[\s\-_]+/)
    .filter(word => word.length > 0); // Remove empty strings from split

  if (words.length === 0) {
    throw new Error('No valid words found in input. Please provide a string with alphanumeric characters.');
  }

  // Convert to camelCase
  return words
    .map((word, index) => {
      const lowerWord = word.toLowerCase();
      // First word stays lowercase, subsequent words are capitalized
      if (index === 0) {
        return lowerWord;
      }
      return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
    })
    .join('');
}

/**
 * Converts a string to dot.case format.
 * 
 * This function transforms various string formats into dot.case, where words are
 * separated by dots and all characters are converted to lowercase. This format is
 * commonly used in configuration keys and identifiers.
 * 
 * @param {string} text - The input string to be converted. Can contain spaces, underscores,
 *                        hyphens, camelCase, and alphanumeric characters.
 * 
 * @returns {string} The input string converted to dot.case format with words separated
 *                   by single dots and all characters in lowercase.
 * 
 * @throws {TypeError} When the input is not a string. Error message specifies the actual
 *                     type received.
 * @throws {Error} When the input is empty, contains only whitespace, or has no valid
 *                 alphanumeric characters. Each case provides a descriptive error message.
 * 
 * @example
 * // Basic conversions
 * toDotCase('hello world');          // Returns: 'hello.world'
 * toDotCase('user_id');              // Returns: 'user.id'
 * toDotCase('helloWorld');           // Returns: 'hello.world'
 * toDotCase('SCREEN_NAME');          // Returns: 'screen.name'
 * 
 * @example
 * // Configuration key usage
 * const configKey = toDotCase('DB_CONNECTION_URL');  // Returns: 'db.connection.url'
 * 
 * @example
 * // Error handling
 * try {
 *   toDotCase('   ');                // Throws Error: Input string contains only whitespace
 * } catch (error) {
 *   console.error(error.message);
 * }
 * 
 * @see toCamelCase
 */
function toDotCase(text) {
  // Type validation
  if (typeof text !== 'string') {
    throw new TypeError(
      `Expected a string, but received ${typeof text}. Input must be a valid string.`
    );
  }

  // Empty string validation
  if (text.length === 0) {
    throw new Error('Input string cannot be empty. Please provide a non-empty string.');
  }

  // Trim whitespace
  const trimmedText = text.trim();

  if (trimmedText.length === 0) {
    throw new Error('Input string contains only whitespace. Please provide a string with valid characters.');
  }

  // Extract only alphanumeric characters and delimiters (spaces, underscores, hyphens)
  const cleanedText = trimmedText.replace(/[^\w\s\-]/g, '');

  if (cleanedText.length === 0) {
    throw new Error(
      'Input string contains no valid alphanumeric characters. ' +
      'Please provide a string with letters or numbers.'
    );
  }

  // Convert to dot.case
  return cleanedText
    // Insert a dot before uppercase letters that follow lowercase letters
    .replace(/([a-z])([A-Z])/g, '$1.$2')
    // Replace spaces, hyphens, and underscores with dots
    .replace(/[\s\-_]+/g, '.')
    // Remove multiple consecutive dots
    .replace(/\.+/g, '.')
    // Remove leading/trailing dots
    .replace(/^\.+|\.+$/g, '')
    // Convert to lowercase
    .toLowerCase();
}

module.exports = {
  toCamelCase,
  toDotCase,
};
