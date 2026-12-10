// Part 3: Fetch (exercises 5, 6 and 7).
import { getJSON } from "./api.js";

// 5. Random quote widget: loading, success and error states.
export function setupQuote() {
  const btn = document.querySelector("#quote-btn");
  const statusEl = document.querySelector("#quote-status");
  const box = document.querySelector("#quote-box");
  const textEl = document.querySelector("#quote-text");
  const authorEl = document.querySelector("#quote-author");

  btn.addEventListener("click", async () => {
    btn.disabled = true;
    statusEl.textContent = "Loading…"; // loading
    box.classList.add("hidden");

    try {
      const { quote, author } = await getJSON("https://dummyjson.com/quotes/random");
      textEl.textContent = `“${quote}”`;
      authorEl.textContent = `— ${author}`;
      box.classList.remove("hidden");
      statusEl.textContent = ""; // success
    } catch (err) {
      statusEl.textContent = `Something went wrong: ${err.message}. Please try again.`; // error
    } finally {
      btn.disabled = false;
    }
  });
}

// 6. Product grid: loads on page load, skeleton while loading,
//    cards rendered with map + destructuring.
function renderSkeleton(grid, count) {
  const skeletons = Array.from({ length: count }, () => {
    const card = document.createElement("div");
    card.className = "animate-pulse rounded-lg border p-3";

    const img = document.createElement("div");
    img.className = "h-40 rounded bg-slate-200";
    const line1 = document.createElement("div");
    line1.className = "mt-3 h-4 w-3/4 rounded bg-slate-200";
    const line2 = document.createElement("div");
    line2.className = "mt-2 h-4 w-1/2 rounded bg-slate-200";

    card.append(img, line1, line2);
    return card;
  });
  grid.replaceChildren(...skeletons);
}

function createProductCard({ title, price, thumbnail, rating }) {
  const card = document.createElement("article");
  card.className = "rounded-lg border bg-white p-3 shadow-sm";

  const img = document.createElement("img");
  img.src = thumbnail;
  img.alt = title;
  img.loading = "lazy";
  img.className = "h-40 w-full rounded object-contain bg-slate-50";

  const titleEl = document.createElement("h4");
  titleEl.className = "mt-3 font-semibold";
  titleEl.textContent = title;

  const info = document.createElement("p");
  info.className = "mt-1 text-sm text-slate-600";
  info.textContent = `$${price} · ⭐ ${rating}`;

  card.append(img, titleEl, info);
  return card;
}

export async function loadProducts() {
  const grid = document.querySelector("#products-grid");
  const statusEl = document.querySelector("#products-status");

  statusEl.textContent = "Loading products…";
  renderSkeleton(grid, 12);

  try {
    const { products } = await getJSON("https://dummyjson.com/products?limit=12");

    if (products.length === 0) {
      grid.replaceChildren();
      statusEl.textContent = "No products found.";
      return;
    }

    grid.replaceChildren(...products.map(createProductCard));
    statusEl.textContent = `Loaded ${products.length} products.`;
  } catch (err) {
    grid.replaceChildren();
    statusEl.textContent = `Could not load products: ${err.message}. Please refresh the page.`;
  }
}

// 7. Kigali weather from Open-Meteo.
export async function loadWeather() {
  const output = document.querySelector("#weather-output");
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m";

  try {
    const { current, current_units } = await getJSON(url);
    output.textContent = `Current temperature in Kigali: ${current.temperature_2m}${current_units.temperature_2m}`;
  } catch (err) {
    output.textContent = `Could not load the weather: ${err.message}`;
  }
}