// ==========================================================
// Expense Tracker - script.js
// ==========================================================

// ---------- 1. Grab HTML elements ----------
const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categoryInput = document.getElementById("expense-category");
const expenseList = document.getElementById("expense-list");
const totalAmountText = document.getElementById("total-amount");
const expenseCountText = document.getElementById("expense-count");
const emptyMessage = document.getElementById("empty-message");

// NEW: elements for custom categories and the monthly summary
const newCategoryInput = document.getElementById("new-category");
const addCategoryBtn = document.getElementById("add-category-btn");
const monthTotalText = document.getElementById("month-total");
const monthNameText = document.getElementById("month-name");

// ---------- 2. Icons and colours ----------
// Icons for the default categories. Custom categories get the 🏷️ icon.
const categoryIcons = {
  Food: "🍔",
  Snacks: "🍟",
  Entertainment: "🎬",
  Study: "📚",
  Beauty: "💄",
  Health: "🏥",
  Travel: "✈️",
  Shopping: "🛍️",
  Books: "📖",
  Other: "✨" // kept so older expenses still look right
};

// Stripe colours for the default categories
const categoryColors = {
  Food: "#ffb04d",
  Snacks: "#ffd166",
  Entertainment: "#c58bff",
  Study: "#7fa8ff",
  Beauty: "#ff8fb8",
  Health: "#5fd3b0",
  Travel: "#6ec6ff",
  Shopping: "#ff7eb6",
  Books: "#b08968",
  Other: "#d9b8c9"
};

// Colours used for custom categories (picked automatically)
const extraColors = ["#ff8fb8", "#f2b632", "#c58bff", "#5fd3b0", "#ffb04d", "#f9a8d4"];

// ---------- 3. Storage layer (the part that fixes the bug) ----------
// Some browsers/previews block localStorage (private mode, strict privacy
// settings, sandboxed previews). In that case calling it throws an error and
// nothing gets saved. So we TEST it first, and use a backup plan if it fails.
let useLocalStorage = true;

try {
  localStorage.setItem("__test__", "1");     // try to write
  localStorage.removeItem("__test__");       // clean up
} catch (error) {
  useLocalStorage = false;                   // storage is blocked
}

// Backup plan: window.name survives a refresh in the same tab
let backupStore = {};
try {
  const parsed = JSON.parse(window.name);
  if (parsed && typeof parsed === "object") {
    backupStore = parsed;
  }
} catch (error) {
  backupStore = {};
}

// Read one saved value (text) by its key
function readItem(key) {
  if (useLocalStorage) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      useLocalStorage = false;
    }
  }
  return backupStore[key] || null;
}

// Write one value (text) by its key
function writeItem(key, value) {
  if (useLocalStorage) {
    try {
      localStorage.setItem(key, value);
      return;
    } catch (error) {
      useLocalStorage = false; // blocked or full: switch to the backup plan
    }
  }
  backupStore[key] = value;
  try {
    window.name = JSON.stringify(backupStore);
  } catch (error) {
    // nothing else we can do
  }
}

// Read a saved array. If the data is missing or broken, return an empty array.
function loadList(key) {
  try {
    const saved = JSON.parse(readItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

// Keep only valid expenses (protects the page from broken saved data)
function cleanExpenses(list) {
  return list
    .filter(function (item) {
      return item && typeof item.name === "string" && isFinite(Number(item.amount));
    })
    .map(function (item) {
      return {
        id: item.id || Date.now() + Math.random(),
        name: item.name,
        amount: Number(item.amount), // makes sure the amount is a number, not text
        category: item.category || "Other",
        date: item.date
      };
    });
}

const defaultCategories = ["Food", "Snacks", "Entertainment", "Study", "Beauty", "Health", "Travel", "Shopping"];

// Load saved data (this runs every time the page opens or refreshes)
let expenses = cleanExpenses(loadList("expenses"));
let categories = loadList("categories");

if (categories.length === 0) {
  categories = defaultCategories.slice();
}

// NEW: make sure every default category exists (so Beauty shows up for older users too)
defaultCategories.forEach(function (category) {
  if (!categories.includes(category)) {
    categories.push(category);
  }
});

// If an expense uses a category that is missing from the list, add it
expenses.forEach(function (expense) {
  if (!categories.includes(expense.category)) {
    categories.push(expense.category);
  }
});

// ---------- 4. Saving ----------
function saveExpenses() {
  writeItem("expenses", JSON.stringify(expenses));
}

function saveCategories() {
  writeItem("categories", JSON.stringify(categories));
}

// If storage is blocked, tell the user clearly instead of failing silently
function showStorageWarning() {
  const note = document.createElement("p");
  note.textContent = "⚠️ Your browser is blocking saving. Open this page in a normal (non-private) Chrome/Edge/Firefox window to keep your data.";
  note.style.cssText = "background:#fff3cd;color:#7a5a00;padding:10px 14px;border-radius:12px;margin:0 auto 16px;max-width:640px;font-size:0.85rem;";
  document.querySelector(".app").prepend(note);
}

// ---------- 5. Small helper functions ----------
function formatMoney(number) {
  return "₹" + number.toLocaleString("en-IN");
}

// Finds a matching key ignoring capital letters ("books" matches "Books")
function findKey(object, name) {
  return Object.keys(object).find(function (key) {
    return key.toLowerCase() === name.toLowerCase();
  });
}

function getIcon(category) {
  const key = findKey(categoryIcons, category);
  return key ? categoryIcons[key] : "🏷️"; // unknown names get a tag icon
}

function getColor(category) {
  const key = findKey(categoryColors, category);
  if (key) {
    return categoryColors[key];
  }
  // For custom categories: use the position in the list to pick a colour
  return extraColors[categories.indexOf(category) % extraColors.length];
}

// Every expense has a date. Older expenses had none, so we use their id (a timestamp).
function getExpenseDate(expense) {
  return new Date(expense.date || expense.id);
}

function bumpElement(element) {
  element.classList.remove("bump");
  void element.offsetWidth; // forces the browser to restart the animation
  element.classList.add("bump");
}

// ---------- 6. Fill the category dropdown ----------
function renderCategories() {
  const selected = categoryInput.value; // remember what was chosen
  categoryInput.innerHTML = "";

  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = getIcon(category) + " " + category;
    categoryInput.appendChild(option);
  });

  if (categories.includes(selected)) {
    categoryInput.value = selected; // put the choice back
  }
}

// ---------- 7. Add a custom category ----------
function addCategory() {
  let name = newCategoryInput.value.trim();

  if (name === "") {
    alert("Please type a category name first.");
    return;
  }

  // Block duplicates (ignoring capital letters): "food" = "Food"
  const exists = categories.some(function (category) {
    return category.toLowerCase() === name.toLowerCase();
  });
  if (exists) {
    alert("That category already exists!");
    return;
  }

  // Make the first letter a capital: "books" -> "Books"
  name = name.charAt(0).toUpperCase() + name.slice(1);

  categories.push(name);
  saveCategories();   // saved in localStorage, so it stays after refresh
  renderCategories();

  categoryInput.value = name; // select the new category automatically
  newCategoryInput.value = "";
}

// ---------- 8. Show everything on the screen ----------
function renderExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach(function (expense) {
    const item = document.createElement("li");
    item.className = "expense-item";
    item.style.borderLeftColor = getColor(expense.category); // coloured stripe

    const iconEl = document.createElement("div");
    iconEl.className = "expense-icon";
    iconEl.textContent = getIcon(expense.category);

    const info = document.createElement("div");
    info.className = "expense-info";

    const nameEl = document.createElement("div");
    nameEl.className = "expense-name";
    nameEl.textContent = expense.name;

    // NEW: show the date next to the category, e.g. "Food • 12 Dec"
    const categoryEl = document.createElement("div");
    categoryEl.className = "expense-category";
    const dateText = getExpenseDate(expense).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    categoryEl.textContent = expense.category + " • " + dateText;

    info.append(nameEl, categoryEl);

    const amountEl = document.createElement("div");
    amountEl.className = "expense-amount";
    amountEl.textContent = formatMoney(expense.amount);

    // Delete button (one for every expense)
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      item.classList.add("removing"); // slide-out animation first
      setTimeout(function () {
        deleteExpense(expense.id);
      }, 300);
    });

    item.append(iconEl, info, amountEl, deleteBtn);
    expenseList.appendChild(item);
  });

  updateSummary();
}

// ---------- 9. Update total, count and monthly total ----------
function updateSummary() {
  let total = 0;
  let monthTotal = 0;
  const today = new Date();

  expenses.forEach(function (expense) {
    total += expense.amount;

    // NEW: add to the monthly total only if the expense is from THIS month and year
    const date = getExpenseDate(expense);
    if (date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear()) {
      monthTotal += expense.amount;
    }
  });

  totalAmountText.textContent = formatMoney(total);
  expenseCountText.textContent = expenses.length;
  monthTotalText.textContent = formatMoney(monthTotal);
  monthNameText.textContent = today.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  bumpElement(totalAmountText);
  bumpElement(expenseCountText);
  bumpElement(monthTotalText);

  emptyMessage.style.display = expenses.length === 0 ? "block" : "none";
}

// ---------- 10. Add a new expense ----------
function addExpense(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (name === "" || isNaN(amount) || amount <= 0) {
    alert("Oops! Please enter a name and an amount greater than 0 🥜");
    return;
  }

  const newExpense = {
    id: Date.now(),
    name: name,
    amount: amount,
    category: category,
    date: new Date().toISOString() // NEW: saves today's date (needed for the monthly summary)
  };

  expenses.push(newExpense);
  saveExpenses();
  renderExpenses();

  form.reset();
  categoryInput.value = category; // keep the same category for the next expense
  nameInput.focus();
}

// ---------- 11. Delete one expense ----------
function deleteExpense(id) {
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });

  saveExpenses();
  renderExpenses();
}

// ---------- 12. Events ----------
form.addEventListener("submit", addExpense);
addCategoryBtn.addEventListener("click", addCategory);

// Pressing Enter inside the category box also adds the category
newCategoryInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    addCategory();
  }
});

// ---------- 13. Start ----------
saveCategories();   // makes sure the default list is stored on first visit
saveExpenses();     // makes sure the cleaned-up expenses are stored too
renderCategories();
renderExpenses();   // draws the list, total, count and monthly total from the saved data

if (!useLocalStorage) {
  showStorageWarning();
}