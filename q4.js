// Reverse Array

function reverseArray() {
  let arr = [10, 5, 25, 11, 8, 15];
  
  let i = 0;
  let j = arr.length - 1;
  let temp;

  while (i < j) {
    temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;

    i++;
    j--;
  }

  return arr;
}

console.log(reverseArray()); 

