// Part 2: Promises by hand.

// 1. wait(ms) returns a Promise that fulfils after ms milliseconds.
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 2. countdown(n) logs n…1 one second apart, then "Go!".
//    onTick lets the page show each number; it defaults to console.log.
export async function countdown(n, onTick = console.log) {
  for (let i = n; i >= 1; i--) {
    onTick(i);
    await wait(1000);
  }
  onTick("Go!");
}

// 3. coinFlip() resolves "heads" or rejects with "tails" after 300ms.
//    We reject with an Error object so it carries a stack trace.
export function coinFlip() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) {
        resolve("heads");
      } else {
        reject(new Error("tails"));
      }
    }, 300);
  });
}