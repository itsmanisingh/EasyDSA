// Missing Number 

function missingnumber() {
    let arr = [1, 2, 3, 5, 6];
    const n = arr[arr.length - 1];
    
    let totalExpectedSum = 0;
    let totalActualSum = 0;
        
    for(let i=0; i<arr.length; i++) {
        totalActualSum += arr[i];
    }

    for(let i=1; i<=n; i++) {
        totalExpectedSum += i;
    }

    let ans = totalExpectedSum - totalActualSum;
    return ans;

    
}

console.log(missingnumber());

// function missingnumber() {
//     let arr =;
    
//     // 1. Get the highest expected number (6)
//     const n = arr[arr.length - 1]; 
    
//     // 2. Calculate what the sum SHOULD be instantly using the formula
//     let totalExpectedSum = (n * (n + 1)) / 2; // 21
    
//     // 3. Calculate what the sum ACTUALLY is using one loop
//     let totalActualSum = 0;
//     for(let i = 0; i < arr.length; i++) {
//         totalActualSum += arr[i]; // 17
//     }

//     // 4. Subtract them to find the missing gap
//     return totalExpectedSum - totalActualSum; // 21 - 17 = 4
// }

// console.log(missingnumber()); // Output: 4
