function removeDuplicateChars() {
  let str = "programming";
  let unique = ""; // Start with an empty string instead of []

  for (let i = 0; i < str.length; i++) {
    let isDuplicate = false;

    // Check if str[i] is already inside the 'unique' string
    for (let j = 0; j < unique.length; j++) {
      if (str[i] === unique[j]) {
        isDuplicate = true;
        break;
      }
    }

    // Add the character if it wasn't found
    if (!isDuplicate) {
      unique += str[i]; // Use '+=' instead of '.push()'
    }
  }

  return unique;
}

console.log(removeDuplicateChars()); // Output: "progamin"
