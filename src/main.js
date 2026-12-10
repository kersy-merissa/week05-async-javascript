import "./style.css";
import { runPredictTheOrder } from "./part1.js";
import { countdown, coinFlip } from "./promises.js";
import { setupQuote, loadProducts, loadWeather } from "./part3.js";
import { loadUsersWithPostCounts, loadWithAllSettled } from "./part4.js";

// ---------- Part 1 ----------
const orderOutput = document.querySelector("#order-output");
document.querySelector("#run-order").addEventListener("click", () => {
  const results = [];
  orderOutput.textContent = "";
  runPredictTheOrder((value) => {
    results.push(value);
    orderOutput.textContent = results.join(", ");
  });
});

// ---------- Part 2 ----------
const countdownBtn = document.querySelector("#countdown-btn");
const countdownOutput = document.querySelector("#countdown-output");

countdownBtn.addEventListener("click", async () => {
  countdownBtn.disabled = true;
  await countdown(5, (value) => {
    console.log(value);
    countdownOutput.textContent = value;
  });
  countdownBtn.disabled = false;
});

const flipThenBtn = document.querySelector("#flip-then");
const flipTryBtn = document.querySelector("#flip-try");
const flipOutput = document.querySelector("#flip-output");

// coinFlip handled with .then / .catch / .finally
flipThenBtn.addEventListener("click", () => {
  flipThenBtn.disabled = true;
  flipOutput.textContent = "Flipping…";

  coinFlip()
    .then((result) => {
      flipOutput.textContent = `.then: You got ${result}! 🎉`;
    })
    .catch((err) => {
      flipOutput.textContent = `.catch: You got ${err.message}. 😢`;
    })
    .finally(() => {
      flipThenBtn.disabled = false;
    });
});

// coinFlip handled with async/await and try / catch / finally
flipTryBtn.addEventListener("click", async () => {
  flipTryBtn.disabled = true;
  flipOutput.textContent = "Flipping…";

  try {
    const result = await coinFlip();
    flipOutput.textContent = `try: You got ${result}! 🎉`;
  } catch (err) {
    flipOutput.textContent = `catch: You got ${err.message}. 😢`;
  } finally {
    flipTryBtn.disabled = false;
  }
});

// ---------- Part 3 ----------
setupQuote();
loadProducts();
loadWeather();

// ---------- Part 4 ----------
loadUsersWithPostCounts();
loadWithAllSettled();