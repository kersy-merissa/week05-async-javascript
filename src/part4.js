// Part 4: Parallel requests (exercises 8 and 9).
import { getJSON } from "./api.js";

const USERS_URL = "https://jsonplaceholder.typicode.com/users";
const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";
const BROKEN_POSTS_URL = "https://jsonplaceholder.typicode.com/postsss"; // broken on purpose (404)

// Counts how many posts each user wrote: { 1: 10, 2: 10, ... }
function countPostsByUser(posts) {
  const counts = {};
  for (const { userId } of posts) {
    counts[userId] = (counts[userId] ?? 0) + 1;
  }
  return counts;
}

function renderUsers(list, users, counts) {
  const items = users.map(({ id, name }) => {
    const li = document.createElement("li");
    li.className = "rounded-lg border bg-white p-3";
    li.textContent = counts ? `${name} (${counts[id] ?? 0} posts)` : name;
    return li;
  });
  list.replaceChildren(...items);
}

// 8. Promise.all: both requests start together. If either fails, everything fails.
export async function loadUsersWithPostCounts() {
  const statusEl = document.querySelector("#all-status");
  const list = document.querySelector("#all-list");

  statusEl.textContent = "Loading users and posts…";

  try {
    const [users, posts] = await Promise.all([getJSON(USERS_URL), getJSON(POSTS_URL)]);
    renderUsers(list, users, countPostsByUser(posts));
    statusEl.textContent = `Loaded ${users.length} users and ${posts.length} posts in parallel.`;
  } catch (err) {
    statusEl.textContent = `Something went wrong: ${err.message}`;
  }
}

// 9. Promise.allSettled: the posts URL is broken, but the users still show.
export async function loadWithAllSettled() {
  const statusEl = document.querySelector("#settled-status");
  const list = document.querySelector("#settled-list");

  statusEl.textContent = "Loading…";

  const [usersResult, postsResult] = await Promise.allSettled([
    getJSON(USERS_URL),
    getJSON(BROKEN_POSTS_URL),
  ]);

  const messages = [];

  if (usersResult.status === "fulfilled") {
    const counts =
      postsResult.status === "fulfilled" ? countPostsByUser(postsResult.value) : null;
    renderUsers(list, usersResult.value, counts);
    messages.push(`Users loaded (${usersResult.value.length}).`);
  } else {
    list.replaceChildren();
    messages.push(`Users failed: ${usersResult.reason.message}.`);
  }

  if (postsResult.status === "fulfilled") {
    messages.push(`Posts loaded (${postsResult.value.length}).`);
  } else {
    messages.push(`Posts failed: ${postsResult.reason.message}, so post counts are not shown.`);
  }

  statusEl.textContent = messages.join(" ");
}