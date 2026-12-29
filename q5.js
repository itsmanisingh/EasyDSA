// Remove duplicates

function removeDuplicates() {
  let arr = [10, 20, 10, 30, 20, 40];
  let unique = [];

  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;

    for (let j = 0; j < unique.length; j++) {
      if (arr[i] === unique[j]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
        unique.push(arr[i]);
    }
  }

  return unique;
}

console.log(removeDuplicates());
