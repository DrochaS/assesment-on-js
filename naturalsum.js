function naturalSummation(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

const n = 7;
console.log(`The sum of natural numbers up to ${n} is: ${naturalSummation(n)}`);
