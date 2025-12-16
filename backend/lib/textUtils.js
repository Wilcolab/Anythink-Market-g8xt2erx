/**
 * Convert text to snake_case
 * @param {string} text - The text to convert
 * @returns {string} The converted snake_case text
 */
function toSnakeCase(text) {
  if (typeof text !== 'string') {
    return '';
  }

  return text
    // Insert an underscore before uppercase letters that follow lowercase letters
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    // Replace spaces, hyphens, and multiple underscores with a single underscore
    .replace(/[\s\-]+/g, '_')
    // Remove any non-alphanumeric characters except underscores
    .replace(/[^\w_]/g, '')
    // Convert to lowercase
    .toLowerCase()
    // Remove leading/trailing underscores
    .replace(/^_+|_+$/g, '');
}

/**
 * Add two numbers together
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The sum of a and b
 */
function addNumbers(a, b) {
  return a + b;
}

module.exports = {
  toSnakeCase,
  addNumbers,
};
