function isAnagram(str1, str2) {
  // 1. If lengths don't match, they can't be anagrams
  if (str1.length !== str2.length) {
    return false;
  }

  let count = {};

  // 2. Count every character in the first string
  for (let i = 0; i < str1.length; i++) {
    let char = str1[i];
    if (count[char]) {
      count[char]++;
    } else {
      count[char] = 1;
    }
  }

  // 3. Subtract characters using the second string
  for (let i = 0; i < str2.length; i++) {
    let char = str2[i];

    // If the character isn't found or count hits 0, it's not an anagram
    if (!count[char]) {
      return false;
    }
    count[char]--;
  }

  return true;
}

console.log(isAnagram("listen", "silent")); // Output: true
console.log(isAnagram("hello", "world")); // Output: false
