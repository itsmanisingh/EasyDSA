// Find Duplicate Element

// function findDuplicate() {
//     let arr = [10, 20, 30, 20, 40];

//     for(let i=0; i < arr.length - 1; i++) {
//         for(let j=i+1; j<arr.length; j++) {
//             if(arr[i] === arr[j]) return arr[i];
//         }
//     }
//     return -1;
// }

// console.log(findDuplicate());

function findDuplicate() {
  let arr = [10, 20, 30, 20, 40, 40];
  let duplicateElem = [];

  for (let i = 0; i < arr.length - 1; i++) {
    let isDuplicate = false;

    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        isDuplicate = true;
        break;
      }
    }

    if (isDuplicate && !duplicateElem.includes(arr[i])) {
      duplicateElem.push(arr[i]);
    }
  }

  return duplicateElem.length > 0 ? duplicateElem : -1;
}

console.log(findDuplicate()); // Output: [20, 40]
