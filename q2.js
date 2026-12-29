// secondLargest Element

function secondLargestElement() {
//   let arr = [10, 5, 25, 8, 15];
  let arr = [10, 10, 5, 8];     
//   let arr = [-10, -5, -25, -2];  

  let largest = arr[0];
  let secondLargest = -Infinity;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (largest != arr[i] && secondLargest < arr[i]) {
      secondLargest = arr[i];
    }
  }
  return secondLargest
}

console.log(secondLargestElement());
