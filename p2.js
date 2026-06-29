//Check Number Palindrome
let num = 121;
let reversedNum = parseInt(num.toString().split("").reverse().join(""));

if (num === reversedNum)
    console.log("Palindrome");
else
    console.log("Not Palindrome");
