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
// NEW: elements for search, filter, empty state and the pie chart
const searchInput = document.getElementById("search-input");
const filterSelect = document.getElementById("filter-category");
const emptyState = document.getElementById("empty-state");
const noResults = document.getElementById("no-results");
const pieChart = document.getElementById("pie-chart");
const chartLegend = document.getElementById("chart-legend");
const chartEmpty = document.getElementById("chart-empty");
const chartWrap = document.getElementById("chart-wrap");

// NEW: elements for dark mode and the PDF report
const themeToggle = document.getElementById("theme-toggle");
const exportBtn = document.getElementById("export-btn");
const printReport = document.getElementById("print-report");

// NEW: elements for custom categories and the monthly summary
const newCategoryInput = document.getElementById("new-category");
const addCategoryBtn = document.getElementById("add-category-btn");
const monthTotalText = document.getElementById("month-total");
const monthNameText = document.getElementById("month-name");

// NEW: elements for the monthly budget
const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");
const budgetAmountText = document.getElementById("budget-amount");
const budgetSpentText = document.getElementById("budget-spent");
const budgetRemainingText = document.getElementById("budget-remaining");
const budgetBar = document.getElementById("budget-bar");
const budgetWarning = document.getElementById("budget-warning");
const budgetCard = document.getElementById("budget-card");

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
  Food: "#f472b6",
  Snacks: "#fbbf24",
  Entertainment: "#a78bfa",
  Study: "#60a5fa",
  Beauty: "#fb7185",
  Health: "#34d399",
  Travel: "#38bdf8",
  Shopping: "#c084fc",
  Books: "#94a3b8",
  Other: "#cbd5e1"
};

// Colours used for custom categories (picked automatically)
const extraColors = ["#f9a8d4", "#818cf8", "#2dd4bf", "#fb923c", "#e879f9", "#a3e635"];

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
        date: item.date,
        edited: item.edited === true // remembers if this expense was edited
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

// NEW: which expense is being edited right now (null = none)
let editingId = null;

// NEW: what the user typed in the search box, and the chosen filter.
// "__all__" means "All Categories".
let searchTerm = "";
let filterCategory = "__all__";

// NEW: the monthly budget (a single number). 0 means "not set yet".
let budget = Number(readItem("budget")) || 0;

// ---------- 4. Saving ----------
function saveExpenses() {
  writeItem("expenses", JSON.stringify(expenses));
}

function saveCategories() {
  writeItem("categories", JSON.stringify(categories));
}

// NEW: save the budget in localStorage
function saveBudget() {
  writeItem("budget", String(budget));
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

  renderFilterOptions(); // NEW: keep the filter dropdown in sync
}

// ---------- NEW: fill the filter dropdown ("All Categories" + every category) ----------
function renderFilterOptions() {
  filterSelect.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "__all__";
  allOption.textContent = "All Categories";
  filterSelect.appendChild(allOption);

  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = getIcon(category) + " " + category;
    filterSelect.appendChild(option);
  });

  // Keep the current filter selected (unless that category no longer exists)
  if (filterCategory === "__all__" || categories.includes(filterCategory)) {
    filterSelect.value = filterCategory;
  } else {
    filterCategory = "__all__";
    filterSelect.value = "__all__";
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

// ---------- Helper: create an element with a class and some text ----------
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) {
    element.textContent = text; // textContent is safe (no HTML injection)
  }
  return element;
}

// ---------- 8. Redraw everything ----------
// Called after add, edit and delete, so the list, totals, budget and pie chart always match.
function renderExpenses() {
  renderList();
  updateSummary();
  renderChart();
}

// ---------- NEW: draw only the expense list (used by search and filter too) ----------
function renderList() {
  expenseList.innerHTML = "";
  let inputToFocus = null;

  const term = searchTerm.trim().toLowerCase();

  // Keep only expenses that match BOTH the search words and the chosen category
  const visible = expenses.filter(function (expense) {
    const categoryMatches = filterCategory === "__all__" || expense.category === filterCategory;
    const nameMatches = expense.name.toLowerCase().includes(term);
    return categoryMatches && nameMatches;
  });

  // Show newest expenses first (slice() copies the array, reverse() flips it)
  visible.slice().reverse().forEach(function (expense) {
    let item;

    if (expense.id === editingId) {
      item = buildEditItem(expense);          // this expense is being edited
      inputToFocus = item.querySelector(".edit-name");
    } else {
      item = buildExpenseItem(expense);       // normal card
    }

    expenseList.appendChild(item);
  });

  // Empty state: no expenses at all.  No results: expenses exist, but none match.
  emptyState.style.display = expenses.length === 0 ? "block" : "none";
  noResults.style.display = expenses.length > 0 && visible.length === 0 ? "block" : "none";

  if (inputToFocus) {
    inputToFocus.focus();
  }
}

// ---------- NEW: draw the pie chart ----------
function renderChart() {
  // 1. Add up the spending of each category: { Food: 350, Travel: 120, ... }
  const totals = {};
  let grandTotal = 0;
  expenses.forEach(function (expense) {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
    grandTotal += expense.amount;
  });

  chartLegend.innerHTML = "";

  // 2. Nothing to show yet
  if (grandTotal <= 0) {
    chartWrap.style.display = "none";
    chartEmpty.style.display = "block";
    return;
  }
  chartWrap.style.display = "flex";
  chartEmpty.style.display = "none";

  // 3. Biggest categories first
  const names = Object.keys(totals).sort(function (a, b) {
    return totals[b] - totals[a];
  });

  // 4. Build the CSS "conic-gradient": each slice gets a start% and end%
  //    Example: "#f472b6 0% 40%, #60a5fa 40% 100%"
  const slices = [];
  let start = 0;

  names.forEach(function (name) {
    const percent = (totals[name] / grandTotal) * 100;
    const end = start + percent;
    const color = getColor(name);
    slices.push(color + " " + start + "% " + end + "%");
    start = end;

    // 5. One legend row for each category
    const row = makeElement("li", "legend-item");
    const dot = makeElement("span", "legend-dot");
    dot.style.background = color;
    row.append(
      dot,
      makeElement("span", "legend-name", getIcon(name) + " " + name),
      makeElement("span", "legend-value", formatMoney(totals[name])),
      makeElement("span", "legend-percent", Math.round(percent) + "%")
    );
    chartLegend.appendChild(row);
  });

  pieChart.style.background = "conic-gradient(" + slices.join(", ") + ")";
  pieChart.setAttribute("aria-label", "Spending by category. Total " + formatMoney(grandTotal));
}

// ---------- NEW: build one normal expense row ----------
function buildExpenseItem(expense) {
  const item = makeElement("li", "expense-item");
  const color = getColor(expense.category);

  // Round icon with a soft tint of the category colour (the "33" makes it transparent)
  const iconEl = makeElement("div", "expense-icon", getIcon(expense.category));
  iconEl.style.background = color + "33";

  // Middle part: name, category and date added
  const info = makeElement("div", "expense-info");
  const nameEl = makeElement("div", "expense-name", expense.name);
  // Category shown as a small coloured pill
  const categoryEl = makeElement("span", "expense-category", expense.category);
  categoryEl.style.background = color + "33";

  // Full date and time, e.g. "12 Dec 2026, 6:27 pm"
  let dateText = getExpenseDate(expense).toLocaleString("en-IN", {
    day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit"
  });
  if (expense.edited) {
    dateText += " · Edited";
  }
  const dateEl = makeElement("div", "expense-date", "Added: " + dateText);
  const meta = makeElement("div", "expense-meta");
  meta.append(categoryEl, dateEl);
  info.append(nameEl, meta);

  const amountEl = makeElement("div", "expense-amount", formatMoney(expense.amount));

  // Buttons: Edit and Delete
  const actions = makeElement("div", "expense-actions");

  const editBtn = makeElement("button", "btn-edit", "Edit");
  editBtn.addEventListener("click", function () {
    editingId = expense.id; // remember which expense we are editing
    renderExpenses();       // redraw: this row becomes a form
  });

  const deleteBtn = makeElement("button", "btn-delete", "Delete");
  deleteBtn.addEventListener("click", function () {
    item.classList.add("removing"); // slide-out animation first
    setTimeout(function () {
      deleteExpense(expense.id);
    }, 300);
  });

  actions.append(editBtn, deleteBtn);
  item.append(iconEl, info, amountEl, actions);
  return item;
}

// ---------- NEW: build the edit form for one expense ----------
function buildEditItem(expense) {
  const item = makeElement("li", "expense-item editing");

  const editForm = makeElement("div", "edit-form");

  // Name box (starts with the current name)
  const nameField = makeElement("input", "edit-name");
  nameField.type = "text";
  nameField.value = expense.name;
  nameField.maxLength = 60;

  // Amount box
  const amountField = makeElement("input", "edit-amount");
  amountField.type = "number";
  amountField.min = "1";
  amountField.step = "any";
  amountField.value = expense.amount;

  // Category dropdown (same list as the main form)
  const categoryField = makeElement("select", "edit-category");
  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = getIcon(category) + " " + category;
    categoryField.appendChild(option);
  });
  categoryField.value = expense.category;

  const row = makeElement("div", "edit-row");
  row.append(amountField, categoryField);

  // Save and Cancel buttons
  const buttons = makeElement("div", "edit-buttons");
  const saveBtn = makeElement("button", "btn-save", "Save");
  const cancelBtn = makeElement("button", "btn-cancel", "Cancel");

  saveBtn.addEventListener("click", function () {
    saveEdit(expense.id, nameField.value, amountField.value, categoryField.value);
  });
  cancelBtn.addEventListener("click", cancelEdit);

  // Keyboard shortcuts: Enter = save, Escape = cancel
  editForm.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      saveEdit(expense.id, nameField.value, amountField.value, categoryField.value);
    } else if (event.key === "Escape") {
      cancelEdit();
    }
  });

  buttons.append(cancelBtn, saveBtn);
  editForm.append(nameField, row, buttons);
  item.appendChild(editForm);
  return item;
}

// ---------- NEW: save the changes of an edited expense ----------
function saveEdit(id, newName, newAmount, newCategory) {
  const name = newName.trim();
  const amount = parseFloat(newAmount);

  // Same checks as when adding an expense
  if (name === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter a name and an amount greater than 0.");
    return;
  }

  // Find the expense with this id and change its details
  expenses.forEach(function (expense) {
    if (expense.id === id) {
      expense.name = name;
      expense.amount = amount;
      expense.category = newCategory;
      expense.edited = true; // so we can show "edited" in the history
      // expense.date is NOT changed: it stays the original "date added"
    }
  });

  editingId = null;
  saveExpenses();    // save to localStorage
  renderExpenses();  // redraw: totals, count, monthly summary and budget update automatically
}

// ---------- NEW: cancel editing ----------
function cancelEdit() {
  editingId = null;
  renderExpenses();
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

  renderBudget(monthTotal); // NEW: update the budget card using this month's spending

}

// ---------- NEW: Show budget, spent, remaining and the red warning ----------
function renderBudget(monthTotal) {
  budgetSpentText.textContent = formatMoney(monthTotal);

  // No budget yet: show a neutral state
  if (budget <= 0) {
    budgetAmountText.textContent = "Not set";
    budgetRemainingText.textContent = "—";
    budgetRemainingText.classList.remove("negative");
    budgetBar.style.width = "0%";
    budgetBar.classList.remove("over");
    budgetWarning.style.display = "none";
    budgetSpentText.classList.remove("negative");
    budgetCard.classList.remove("over-budget");
    return;
  }

  const remaining = budget - monthTotal;
  const percent = Math.min(100, (monthTotal / budget) * 100); // never wider than the bar

  budgetAmountText.textContent = formatMoney(budget);
  budgetBar.style.width = percent + "%";

  if (remaining < 0) {
    // Over budget: red text, red bar and a warning message
    budgetRemainingText.textContent = "-" + formatMoney(Math.abs(remaining));
    budgetRemainingText.classList.add("negative");
    budgetBar.classList.add("over");
    budgetWarning.textContent = "⚠️ Warning! You are over budget by " + formatMoney(Math.abs(remaining)) + " this month.";
    budgetWarning.style.display = "block";
    budgetSpentText.classList.add("negative");   // highlight the exceeded amount in red
    budgetCard.classList.add("over-budget");     // red border around the whole card
  } else {
    budgetRemainingText.textContent = formatMoney(remaining);
    budgetRemainingText.classList.remove("negative");
    budgetBar.classList.remove("over");
    budgetWarning.style.display = "none";
    budgetSpentText.classList.remove("negative");
    budgetCard.classList.remove("over-budget");
  }
}

// ---------- NEW: Set the budget ----------
function setBudget(event) {
  event.preventDefault();

  const amount = parseFloat(budgetInput.value);

  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a budget greater than 0.");
    return;
  }

  budget = amount;
  saveBudget();
  updateSummary(); // recalculates everything, including the warning
}

// ---------- 10. Add a new expense ----------
function addExpense(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (name === "" || isNaN(amount) || amount <= 0) {
    alert("Please enter a name and an amount greater than 0.");
    return;
  }

  // Every expense needs its own unique id (the current time in milliseconds).
  // If another expense already has this id, add 1 until it is unique.
  let newId = Date.now();
  while (expenses.some(function (expense) { return expense.id === newId; })) {
    newId++;
  }

  const newExpense = {
    id: newId,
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
  if (editingId === id) {
    editingId = null;
  }
  expenses = expenses.filter(function (expense) {
    return expense.id !== id;
  });

  saveExpenses();
  renderExpenses();
}

// ==========================================================
// NEW: DARK MODE
// ==========================================================
// Which theme is active? We read the saved choice ("light" or "dark").
let theme = readItem("theme");
if (theme !== "dark" && theme !== "light") {
  // First visit: follow the device setting (matchMedia asks the browser if the device uses dark mode)
  theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

// Apply a theme: CSS reacts to the data-theme attribute on the <html> tag
function applyTheme(newTheme) {
  theme = newTheme;
  document.documentElement.setAttribute("data-theme", theme);

  // Button shows what you will switch TO: sun in dark mode, moon in light mode
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");

  // Colour of the phone's browser bar
  const themeColorTag = document.querySelector('meta[name="theme-color"]');
  if (themeColorTag) {
    themeColorTag.setAttribute("content", theme === "dark" ? "#1a1430" : "#f3e8ff");
  }
}

// Clicking the button flips the theme and saves it (so it stays after refresh)
function toggleTheme() {
  applyTheme(theme === "dark" ? "light" : "dark");
  writeItem("theme", theme);
}

// ==========================================================
// NEW: EXPORT TO PDF
// ==========================================================
// How it works: we fill the hidden "print-report" section with your data,
// then open the browser's print window. Choose "Save as PDF" there.
// This needs no library, and the report looks the same in light and dark mode.

// Helper: total of ALL expenses
function getTotalSpent() {
  let total = 0;
  expenses.forEach(function (expense) {
    total += expense.amount;
  });
  return total;
}

// Helper: total of expenses added THIS month (same rule as the monthly summary)
function getMonthTotal() {
  const today = new Date();
  let total = 0;
  expenses.forEach(function (expense) {
    const date = getExpenseDate(expense);
    if (date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear()) {
      total += expense.amount;
    }
  });
  return total;
}

// Helper: build a table from a list of headers and a list of rows (each row is a list of text)
function makeTable(headers, rows, numberColumns) {
  const table = makeElement("table", "report-table");

  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  headers.forEach(function (text, index) {
    headRow.appendChild(makeElement("th", numberColumns.includes(index) ? "num" : "", text));
  });
  head.appendChild(headRow);

  const body = document.createElement("tbody");
  rows.forEach(function (row) {
    const tr = document.createElement("tr");
    row.forEach(function (text, index) {
      tr.appendChild(makeElement("td", numberColumns.includes(index) ? "num" : "", text));
    });
    body.appendChild(tr);
  });

  table.append(head, body);
  return table;
}

// Helper: a section with a heading
function makeSection(title) {
  const section = makeElement("div", "report-section");
  section.appendChild(makeElement("h2", "", title));
  return section;
}

// Build the whole report from the current data
function buildReport() {
  printReport.innerHTML = "";

  const now = new Date();
  const dateText = now.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const monthText = now.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  const totalSpent = getTotalSpent();
  const monthTotal = getMonthTotal();

  // ----- Header: project name + date -----
  const header = makeElement("div", "report-header");
  const brand = makeElement("div", "report-brand");
  brand.append(makeElement("h1", "", "Pocket Flow"), makeElement("p", "", "Expense Report"));
  const meta = makeElement("div", "report-meta");
  meta.append(makeElement("div", "", "Generated on"), makeElement("strong", "", dateText));
  header.append(brand, meta);
  printReport.appendChild(header);

  // ----- Summary: budget, spent, remaining, monthly summary -----
  const summary = makeSection("Summary");
  const remaining = budget - monthTotal;

  let remainingText = "—";
  if (budget > 0) {
    remainingText = remaining < 0 ? "-" + formatMoney(Math.abs(remaining)) + " (over budget)" : formatMoney(remaining);
  }

  summary.appendChild(makeTable(["Item", "Amount"], [
    ["Total Budget (monthly)", budget > 0 ? formatMoney(budget) : "Not set"],
    ["Total Spent (all time)", formatMoney(totalSpent)],
    ["Spent in " + monthText + " (monthly summary)", formatMoney(monthTotal)],
    ["Remaining Budget (this month)", remainingText],
    ["Number of expenses", String(expenses.length)]
  ], [1]));

  if (budget > 0 && remaining < 0) {
    summary.appendChild(makeElement("p", "report-warning", "Warning: you are over budget by " + formatMoney(Math.abs(remaining)) + " this month."));
  }
  printReport.appendChild(summary);

  // ----- Spending by category -----
  const totals = {};
  const counts = {};
  expenses.forEach(function (expense) {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
    counts[expense.category] = (counts[expense.category] || 0) + 1;
  });
  const usedNames = Object.keys(totals).sort(function (a, b) {
    return totals[b] - totals[a]; // biggest first
  });

  const byCategory = makeSection("Spending by Category");
  if (usedNames.length === 0) {
    byCategory.appendChild(makeElement("p", "", "No spending recorded yet."));
  } else {
    byCategory.appendChild(makeTable(["Category", "Expenses", "Amount", "Share"], usedNames.map(function (name) {
      return [name, String(counts[name]), formatMoney(totals[name]), Math.round((totals[name] / totalSpent) * 100) + "%"];
    }), [1, 2, 3]));
  }
  printReport.appendChild(byCategory);

  // ----- All expenses (newest first). Search and filter are ignored: the report has EVERYTHING. -----
  const all = makeSection("All Expenses (" + expenses.length + ")");
  if (expenses.length === 0) {
    all.appendChild(makeElement("p", "", "No expenses recorded yet."));
  } else {
    all.appendChild(makeTable(["#", "Date", "Expense", "Category", "Amount"], expenses.slice().reverse().map(function (expense, index) {
      const date = getExpenseDate(expense).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      return [String(index + 1), date, expense.name + (expense.edited ? " (edited)" : ""), expense.category, formatMoney(expense.amount)];
    }), [4]));
  }
  printReport.appendChild(all);

  // ----- All categories (including ones with no spending yet) -----
  const categorySection = makeSection("Categories");
  const chips = makeElement("div", "report-chips");
  categories.forEach(function (category) {
    chips.appendChild(makeElement("span", "", category));
  });
  categorySection.appendChild(chips);
  printReport.appendChild(categorySection);

  // ----- Footer -----
  printReport.appendChild(makeElement("div", "report-footer", "Pocket Flow · Smart spending. Simple tracking. · " + dateText));
}

// The Export button: build the report, then open the print window
function exportToPdf() {
  buildReport();
  window.print();
}

// The browser's default PDF file name comes from the page title,
// so we set a nice title while printing and put the old one back after.
const originalTitle = document.title;

if (window.addEventListener) {
  // "beforeprint" also runs if the user presses Ctrl+P, so the report is always fresh
  window.addEventListener("beforeprint", function () {
    buildReport();
    document.title = "Pocket Flow Report - " + new Date().toISOString().slice(0, 10);
  });
  window.addEventListener("afterprint", function () {
    document.title = originalTitle;
  });
}

// ---------- 12. Events ----------
form.addEventListener("submit", addExpense);
addCategoryBtn.addEventListener("click", addCategory);
budgetForm.addEventListener("submit", setBudget); // NEW

// NEW: search while typing ("input" fires on every key press)
searchInput.addEventListener("input", function () {
  searchTerm = searchInput.value;
  renderList();
});

// NEW: dark mode button and PDF export button
themeToggle.addEventListener("click", toggleTheme);
exportBtn.addEventListener("click", exportToPdf);

// NEW: filter when the dropdown changes
filterSelect.addEventListener("change", function () {
  filterCategory = filterSelect.value;
  renderList();
});

// Pressing Enter inside the category box also adds the category
newCategoryInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    addCategory();
  }
});

// ---------- 13. Start ----------
applyTheme(theme); // NEW: show the saved theme (light or dark)
if (budget > 0) {
  budgetInput.value = budget; // NEW: show the saved budget inside the box
}

saveCategories();   // makes sure the default list is stored on first visit
saveExpenses();     // makes sure the cleaned-up expenses are stored too
renderCategories();
renderExpenses();   // draws the list, total, count and monthly total from the saved data

if (!useLocalStorage) {
  showStorageWarning();
}