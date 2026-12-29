// Move Zeroes to end

// function moveZeroToEnd() {
//     let arr = [0, 10, 0, 5, 8, 0, 3];
//     let position = 0;

//     for (let i=0; i<arr.length; i++) {
//         if (arr[i] !== 0) {
//             arr[position] = arr[i];
//             position++;
//         }
//     }

//     while (position < arr.length) {
//         arr[position] = 0;
//         position++;
//     }
//     return arr;
// }

// console.log(moveZeroToEnd());

function moveZeroToEnd() {
  let arr = [0, 10, 0, 5, 8, 0, 3];
  let m = 0;
  let n = 0;
  let temp;

  for (let i = 0; i < arr.length; i++) {
    if (arr[n] != 0) {
      temp = arr[m];
      arr[m] = arr[n];
      arr[n] = temp;
      n++;
      m++;
    } else n++;
  }
  return arr;
}

console.log(moveZeroToEnd());
