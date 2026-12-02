function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    const letter = text[i].toLowerCase();
    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("hello"));
console.log(countVowels("javascript"));
console.log(countVowels(""));
console.log(countVowels("HELLO"));
