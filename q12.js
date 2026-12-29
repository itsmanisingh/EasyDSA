// Palindrome String

let str = "madam";
let reversed = "";

for (let i = str.length - 1; i >= 0 ; i--) {
  reversed += str[i];
}

if (str === reversed) {
    console.log("Given string is Palindrome");
} else {
    console.log("Given string is not Palindrome");
}

// "I reverse the given string using a loop and store it in another string. Then I compare the original string with the reversed string. If both are equal, the string is a palindrome."

// Time: O(n)
// Space: O(n)