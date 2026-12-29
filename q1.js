// Largest Element

function largestElement() {
  let arr = [10, 5, 25, 8, 15];
  let largestValue = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if(arr[i] > largestValue) {
        largestValue = arr[i];
    }
  }
  console.log(largestValue);
}

largestElement();
