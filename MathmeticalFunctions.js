function factorial(n) {
    // Input validation
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
        return "Error: Input must be a non-negative integer.";
    }

    if (n === 0 || n === 1) {
        return 1;
    }

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
        
        if (result > Number.MAX_SAFE_INTEGER) {
            console.warn(`Warning: Factorial of ${n} exceeds Number.MAX_SAFE_INTEGER.`);
        }
    }
    return result;
}
console.log(`Factorial of 5 (5!): ${factorial(5)}`);
function isPrime(n) {

    if (typeof n !== 'number' || !Number.isInteger(n)) {
        return "Error: Input must be an integer.";
    }


    if (n <= 1) {
        return false;
    }
    

    if (n <= 3) {
        return true;
    }
    

    if (n % 2 === 0 || n % 3 === 0) {
        return false;
    }

    for (let i = 5; i * i <= n; i = i + 6) {
        if (n % i === 0 || n % (i + 2) === 0) {
            return false;
        }
    }
    
    return true;
}
console.log(`Is 17 prime? ${isPrime(17)}`);
function fibonacci(n) {

    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
        return "Error: Input must be a non-negative integer.";
    }

    if (n === 0) {
        return [];
    }
    if (n === 1) {
        return [0];
    }

    let sequence = [0, 1];
    
    for (let i = 2; i < n; i++) {
        const nextTerm = sequence[i - 1] + sequence[i - 2];
        sequence.push(nextTerm);
    }
    
    return sequence;
}
console.log(`Fibonacci sequence (n=8): ${fibonacci(8)}`); 