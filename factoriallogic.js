function calculateFactorial(n) {
  try {
  
    if (typeof n !== 'number' || isNaN(n)) {
      throw new Error("Input must be a valid number");
    }

    if (!Number.isInteger(n)) {
      throw new Error("Input must be an integer");
    }

    if (n < 0) {
      throw new Error("Factorial is not defined for negative numbers");
    }

    
    if (n === 0) {
      return 1;
    }

   
    let result = 1;
    for (let i = 1; i <= n; i++) {
      if (result > Number.MAX_SAFE_INTEGER / i) {
        throw new Error("Result too large for safe integer arithmetic");
      }
      result *= i;
    }

    return result;

  } catch (error) {
    console.error(`Error calculating factorial: ${error.message}`);
    return null; 
  }
}

console.log("--- Factorial Calculations ---");
console.log(`0! = ${calculateFactorial(0)}`);    
console.log(`5! = ${calculateFactorial(5)}`);     
console.log(`10! = ${calculateFactorial(10)}`);   

// Error cases
console.log("\n--- Error Handling ---");
console.log(`Invalid input: ${calculateFactorial("abc")}`);
console.log(`Negative number: ${calculateFactorial(-5)}`);
console.log(`Non-integer: ${calculateFactorial(3.5)}`);
console.log(`Undefined: ${calculateFactorial(undefined)}`);
