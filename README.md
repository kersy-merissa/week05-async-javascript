# Async Lab: Week 5 · Day 4

Classwork for **Asynchronous JavaScript (Promises & Async/Await)**. Every exercise from the class notes is on one page, built with Vite + Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open the link Vite prints (usually http://localhost:5173). Open DevTools → Console to see the `console.log` output too.

## Part 1: Predict the order

```js
console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => console.log(3))
;(async () => {
  console.log(4)
  await null
  console.log(5)
})()
console.log(6)
```

**Prediction: 1, 4, 6, 3, 5, 2**, and the actual output matches.

- **1, 4, 6** are synchronous and run first. The async function runs normally until its first `await`, so 4 prints straight away.
- **3, 5** are microtasks (a Promise `.then` and the code after `await`). They run as soon as the call stack is empty, in the order they were queued.
- **2** is a `setTimeout` task. Even with 0 ms it waits until all microtasks are finished.

Code: `src/part1.js`

## Part 2: Promises by hand

`src/promises.js`

1. `wait(ms)` returns a Promise that fulfils after `ms` milliseconds.
2. `countdown(n)` shows n…1 one second apart using `async/await` and `wait`, then "Go!".
3. `coinFlip()` resolves `"heads"` or rejects with an `Error("tails")` after 300 ms. It's handled twice in `src/main.js`: once with `.then/.catch/.finally` and once with `try/catch/finally`.

## Part 3: Fetch

| # | Exercise | Where |
|---|---|---|
| 4 | `getJSON(url)` helper that checks `response.ok` (fetch doesn't reject on 404/500) | `src/api.js` |
| 5 | Random quote widget from `dummyjson.com/quotes/random` with loading, success and error states | `src/part3.js` |
| 6 | Product grid from `dummyjson.com/products?limit=12` on page load, built with `map` + destructuring, with an `animate-pulse` skeleton while loading | `src/part3.js` |
| 7 | Current temperature in Kigali from Open-Meteo | `src/part3.js` |

## Part 4: Parallel requests

`src/part4.js`

8. **Promise.all** loads users and posts at the same time, then shows each user's name with their number of posts.
9. **Promise.allSettled** uses a posts URL that is broken on purpose (`/postsss`, which returns 404). The users still show, and the page reports that the posts failed. With `Promise.all`, one failure would have hidden everything.

## Project structure

```
async-lab/
├── index.html        # Page layout, one section per part
├── vite.config.js    # Vite + Tailwind plugin
├── package.json
└── src/
    ├── main.js       # Connects buttons and starts the loads
    ├── api.js        # getJSON helper
    ├── part1.js      # Predict the order
    ├── promises.js   # wait, countdown, coinFlip
    ├── part3.js      # Quote, products, weather
    ├── part4.js      # Promise.all and Promise.allSettled
    └── style.css     # Imports Tailwind
```

## Key ideas I practised

- JavaScript is single-threaded. Timers and fetch are handed to the browser, and the **event loop** runs their callbacks when the call stack is empty. **Microtasks** (Promises) run before **tasks** (setTimeout).
- A Promise is **pending**, then **fulfilled** or **rejected**, and never changes after it settles.
- `async/await` is easier-to-read syntax on top of Promises. Errors are handled with `try/catch`.
- `fetch` needs two awaits (`fetch`, then `response.json()`) and a manual `response.ok` check.
- Every request shows **loading**, **success** and **error** states on the page, with `aria-live="polite"` for screen readers.
- Independent requests run in parallel with `Promise.all`. `Promise.allSettled` keeps working data when one request fails.

## Author

Derrick Mugisha