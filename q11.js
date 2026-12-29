// Reverse String

let str = "hello";
let reversed = "";

for (let i = str.length - 1; i >= 0 ; i--) {
  reversed += str[i];
}
 
console.log(reversed);

// "I start from the last character of the string and iterate toward the first character. For each character, I append it to a new string called reversed."

// Complexity
// Time: O(n) — we visit every character once.
// Space: O(n) — we create a new string to store the reversed result.