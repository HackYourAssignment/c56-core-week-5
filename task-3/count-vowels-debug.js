/**
 * JsDoc for editor hints
 * Counts vowels
 * @function
 * @param {string} text
 * @returns {number}
 */

function countVowels(text) {
  if (typeof text !== 'string') {
    return 0;
  }

  const res = text.match(/[aeiou]/gi);

  return res ? res.length : 0;
}
