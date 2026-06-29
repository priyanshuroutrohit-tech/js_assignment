//Find Smallest Number
let min = numbers[0];

for (let n of numbers) {
    if (n < min)
        min = n;
}
console.log(min);