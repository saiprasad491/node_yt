console.log("Hello from Node Js!");
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("What is your name? ", (name) => {
  console.log(`Hello, ${name}!`);
  rl.close();
});
rl.on("close", () => {
  console.log("Goodbye! Interface closed.");
  process.exit(0);
});








