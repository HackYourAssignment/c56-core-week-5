function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    text[i] = text[i].toLowerCase();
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
console.log(countVowels("hello"));
console.log(countVowels("javascript"));
console.log(countVowels(""));
console.log(countVowels("JAVASCRIPT"));
console.log(countVowels("HELLO"));
