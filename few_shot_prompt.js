/**
 * Convert text to camelCase
 * @param {string} text - The text to convert
 * @returns {string} The converted camelCase text
 */
function toCamelCase(text) {
  if (typeof text !== 'string') {
    return '';
  }

  return text
    // Replace spaces, underscores, and hyphens with spaces for splitting
    .replace(/[\s\-_]+/g, ' ')
    // Trim whitespace
    .trim()
    // Split by spaces and process each word
    .split(' ')
    .map((word, index) => {
      // Convert word to lowercase
      const lowerWord = word.toLowerCase();
      // Capitalize first letter of all words except the first one
      if (index === 0) {
        return lowerWord;
      }
      return lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
    })
    .join('');
}

module.exports = {
  toCamelCase,
};
