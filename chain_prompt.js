/**
 * Converts a string to kebab-case format.
 * 
 * This function transforms various string formats into kebab-case, where words are
 * separated by hyphens and all characters are converted to lowercase. This format is
 * commonly used in CSS classes, URLs, and command-line arguments.
 * 
 * @param {string} text - The input string to be converted. Can contain spaces, underscores,
 *                        dots, camelCase, and alphanumeric characters.
 * 
 * @returns {string} The input string converted to kebab-case format with words separated
 *                   by single hyphens and all characters in lowercase.
 * 
 * @throws {TypeError} When the input is not a string. Error message specifies the actual
 *                     type received.
 * @throws {Error} When the input is empty, contains only whitespace, or has no valid
 *                 alphanumeric characters. Each case provides a descriptive error message.
 * 
 * @example
 * // Basic conversions
 * toKebabCase('hello world');        // Returns: 'hello-world'
 * toKebabCase('user_id');            // Returns: 'user-id'
 * toKebabCase('helloWorld');         // Returns: 'hello-world'
 * toKebabCase('SCREEN_NAME');        // Returns: 'screen-name'
 * toKebabCase('first name');         // Returns: 'first-name'
 * 
 * @example
 * // CSS class usage
 * const className = toKebabCase('myCustomButton');  // Returns: 'my-custom-button'
 * 
 * @example
 * // URL slug usage
 * const urlSlug = toKebabCase('Product Name');      // Returns: 'product-name'
 * 
 * @example
 * // Error handling
 * try {
 *   toKebabCase('');                 // Throws Error: Input string cannot be empty
 * } catch (error) {
 *   console.error(error.message);
 * }
 * 
 * @see toCamelCase
 * @see toDotCase
 */
function toKebabCase(text) {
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

  // Extract only alphanumeric characters and delimiters (spaces, underscores, hyphens, dots)
  const cleanedText = trimmedText.replace(/[^\w\s\-\.]/g, '');

  if (cleanedText.length === 0) {
    throw new Error(
      'Input string contains no valid alphanumeric characters. ' +
      'Please provide a string with letters or numbers.'
    );
  }

  // Convert to kebab-case
  return cleanedText
    // Insert a hyphen before uppercase letters that follow lowercase letters
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    // Replace spaces, underscores, and dots with hyphens
    .replace(/[\s_\.]+/g, '-')
    // Remove multiple consecutive hyphens
    .replace(/-+/g, '-')
    // Remove leading/trailing hyphens
    .replace(/^-+|-+$/g, '')
    // Convert to lowercase
    .toLowerCase();
}

module.exports = {
  toKebabCase,
};
