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
  Food: "🍜",
  Snacks: "🍿",
  Entertainment: "🎬",
  Health: "💊",
  Study: "📚",
  Shopping: "🛍️",
  Travel: "🚌",
  Other: "✨" // kept so your older expenses still look right
};

// Stripe colours for the default categories
const categoryColors = {
  Food: "#ffb36b",
  Snacks: "#ffd166",
  Entertainment: "#c084fc",
  Health: "#5fd3c4",
  Study: "#8f9bff",
  Shopping: "#ff7eb6",
  Travel: "#7cc4ff",
  Other: "#b9a7ff"
};

// Colours used for custom categories (picked automatically)
const extraColors = ["#ff8fc7", "#a78bfa", "#7cc4ff", "#5fd3c4", "#ffb36b", "#f9a8d4"];

// ---------- 3. Main data (loaded from localStorage) ----------
const defaultCategories = ["Food", "Snacks", "Entertainment", "Health", "Study", "Shopping", "Travel"];

// Helper: read a saved list from localStorage safely
function loadList(key) {
  try {
    // JSON.parse turns the saved text back into an array
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (error) {
    return []; // if the saved data is broken, start fresh
  }
}

let expenses = loadList("expenses");
let categories = loadList("categories");

// First visit? Use the default categories.
if (categories.length === 0) {
  categories = defaultCategories.slice(); // slice() makes a copy
}

// Safety: if an old expense uses a category that is not in the list, add it
expenses.forEach(function (expense) {
  if (!categories.includes(expense.category)) {
    categories.push(expense.category);
  }
});

// ---------- 4. Saving ----------
function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function saveCategories() {
  localStorage.setItem("categories", JSON.stringify(categories));
}

// ---------- 5. Small helper functions ----------
function formatMoney(number) {
  return "₹" + number.toLocaleString("en-IN");
}

function getIcon(category) {
  return categoryIcons[category] || "🏷️";
}

function getColor(category) {
  if (categoryColors[category]) {
    return categoryColors[category];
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
  const name = newCategoryInput.value.trim();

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

  categories.push(name);
  saveCategories();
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
    alert("Please enter a valid name and an amount greater than 0.");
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
renderCategories();
renderExpenses();