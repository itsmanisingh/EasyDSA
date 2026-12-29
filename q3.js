// smallest Element

function smallestElement() {
  let arr = [10, 5, 25, 8, 15];
  let smallestValue = Infinity;

  for (let i = 0; i < arr.length; i++) {
    if(arr[i] < smallestValue) {
        smallestValue = arr[i];
    }
  }
  return smallestValue;
}

console.log(smallestElement());
