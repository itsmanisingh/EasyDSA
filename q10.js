// Common Elements

function commonElements() {
  let arr1 = [10, 20, 30, 40];
  let arr2 = [20, 40, 50, 60];

  let common = [];

  for (let i=0; i<arr1.length; i++) {
    for (let j=0; j<arr2.length; j++) {
        if (arr1[i] === arr2[j]) {
            common.push(arr1[i]);
            break;
        }
    }
  }

  return common;
}

console.log(commonElements());
