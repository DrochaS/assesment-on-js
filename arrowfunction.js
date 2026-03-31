const greet = (name = "Guest") => {
  return `Hello, ${name}!`;
};

console.log(greet("Alice"));         
console.log(greet("Bob"));           
console.log(greet());                



