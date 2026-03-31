const delayedPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Task Complete!");
  }, 2000); // 2000 milliseconds = 2 seconds
});
delayedPromise.then((message) => {
  console.log(message); 
});
console.log("Promise created, waiting for resolution...");
