function countVowels(text) {
  text = text.toLowerCase();
  let count = 0;

  for (let i = 0; i <= text.length; i++) {
    if (
      text[i] === "a" ||
      text[i] === "e" ||
      text[i] === "i" ||
      text[i] === "o" ||
      text[i] === "u"
    ) {
      count++;
    }
  }

  return count;
}
const text1 = countVowels("Hello Worlda");
const text2 = countVowels("This is a test stringa");
const text3 = countVowels("AEIOU are vowelsa");
const text4 = countVowels("1ebcdfghjklmnpq14rstvwxyz");

console.log(`Text1 has ${text1} vowels`);
console.log(`Text2 has ${text2} vowels`);
console.log(`Text3 has ${text3} vowels`);
console.log(`Text4 has ${text4} vowels`);

// Conclusion: The function works correctly and counts the number of vowels for a given string.
//  the original code had a bug in counting capital letter vowels, so I added a line to correctly count the the capital letter vowels.
