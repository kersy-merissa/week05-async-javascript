// Part 1: Predict the order.
//
// PREDICTION: 1, 4, 6, 3, 5, 2
//
// Why:
// - 1, 4 and 6 are synchronous, so they run first, in order.
//   (The async function runs synchronously until its first await, so 4 prints right away.)
// - 3 and 5 are microtasks (a Promise .then and the code after "await null").
//   Microtasks run as soon as the call stack is empty, in the order they were queued: 3, then 5.
// - 2 is a setTimeout callback, a (macro)task. Even with 0ms it waits until
//   all microtasks have finished, so it prints last.

export function runPredictTheOrder(onLog) {
  const log = (value) => {
    console.log(value);
    onLog(value);
  };

  log(1);
  setTimeout(() => log(2), 0);
  Promise.resolve().then(() => log(3));
  (async () => {
    log(4);
    await null;
    log(5);
  })();
  log(6);
}