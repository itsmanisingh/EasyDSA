// Count vowels

let str = "hello";

let count = 0;

for (let i = 0; i < str.length; i++) {
    if (
        str[i] === 'a' ||
        str[i] === 'e' ||
        str[i] === 'i' ||
        str[i] === 'o' ||
        str[i] === 'u' 
        ) {
        count ++;
    }
}

console.log(count);


// Interview explanation

// "I iterate through every character of the string. For each character, I check whether it is one of the five vowels. If it is, I increment the count."

// Complexity
// Time: O(n)
// Space: O(1)

// let count = 0;

// for (let i = 0; i < str.length; i++) {
//     // Check the current character
//     switch (str[i]) {
//         case 'a':
//         case 'e':
//         case 'i':
//         case 'o':
//         case 'u':
//             count++; // This runs if the character matches ANY of the vowels above
//             break;
//         default:
//             break; 