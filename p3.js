//Find All Palindrome Words in an Array
let arr = ["madam", "hello", "level", "world"];

let result = arr.filter(word =>
    word === word.split("").reverse().join("")
);

console.log(result);