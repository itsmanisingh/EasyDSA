// Character Frequency

let str = "hello";

let frequency = {};

for (let i = 0; i < str.length; i++) {
    if (frequency[str[i]] !== undefined) {
        frequency[str[i]] += 1;
    } else {
        frequency[str[i]] = 1;
    }
}

console.log(frequency);

// ⭐ Interview explanation

// "I use an object to store each character as a key and its occurrence count as the value. I loop through the string. If the character already exists, I increment its count; otherwise, I initialize it to 1."

// Complexity
// Time: O(n)
// Space: O(n) in the worst case, when every character is different.