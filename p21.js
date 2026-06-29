//filter palandrome words
let arr = ["madam", "hello", "level", "world"];

let result = arr.filter(word =>
    word === word.split("").reverse().join("")
);

console.log(result);