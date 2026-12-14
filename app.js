const menuDays = [
  {
    date: "2026-12-01",
    entrees: [
      { name: "Cheese Stuffed Breadsticks w/ Garlic Herb Seasoning", tags: ["cheese", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Walking Taco", tags: ["protein", "beans", "vegetables", "processed", "refined"] },
    ],
  },
  {
    date: "2026-12-02",
    entrees: [
      { name: "Baked Potato served with ham, cheese, and/or chili", tags: ["vegetables", "processed", "cheese"] },
      { name: "Chicken Tenders", tags: ["protein", "fried"] },
      { name: "Diced Ham", tags: ["protein", "processed"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Homemade Chili", tags: ["beans", "vegetables"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-03",
    entrees: [
      { name: "Big Daddy's Four Cheese Pizza", tags: ["cheese", "refined"] },
      { name: "Big Daddy's Pepperoni Pizza", tags: ["cheese", "refined", "processed"] },
      { name: "Breaded Chicken Drumstick", tags: ["protein", "fried"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-04",
    entrees: [
      { name: "Cheesy Bosco Sticks", tags: ["cheese", "refined"] },
      { name: "Chicken Parmesan with Rotini Noodles", tags: ["protein", "cheese", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-07",
    entrees: [
      { name: "Cheesy Pizza Crunchers", tags: ["cheese", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Honey Sriracha Chicken", tags: ["protein", "vegetables"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-08",
    entrees: [
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Nacho Bar Entree", tags: ["protein", "beans", "vegetables", "cheese"] },
      { name: "Pork Tenderloin Sandwich", tags: ["protein", "processed", "refined"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-09",
    entrees: [
      { name: "Breaded Chicken Sandwich", tags: ["protein", "fried", "refined"] },
      { name: "French Toast Sticks", tags: ["sweet", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Pork Sausage Patty", tags: ["protein", "processed"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-10",
    entrees: [
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Hamburger", tags: ["protein", "processed"] },
      { name: "Pork Carnita Street Tacos", tags: ["protein", "beans", "vegetables", "processed", "refined"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-11",
    entrees: [
      { name: "Big Daddy Buffalo Chicken Pizza", tags: ["protein", "cheese", "refined"] },
      { name: "Big Daddy's Four Cheese Pizza", tags: ["cheese", "refined"] },
      { name: "Cook's Choice", tags: [] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-14",
    entrees: [
      { name: "Breaded Mozzarella Cheese Sticks", tags: ["cheese", "fried", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Mandarin Orange Chicken", tags: ["protein", "vegetables", "sweet"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-15",
    entrees: [
      { name: "Build-Your-Own Burrito Bowl", tags: ["protein", "beans", "vegetables"] },
      { name: "Cheesy Garlic French Bread Pizza", tags: ["cheese", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Pepperoni French Bread Pizza", tags: ["cheese", "refined", "processed"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-16",
    entrees: [
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Italian Beef Pasta Bake", tags: ["protein", "processed", "cheese", "refined"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Wild Mike's Cheese Bites w/ Garlic Herb Seasoning", tags: ["cheese", "refined"] },
    ],
  },
  {
    date: "2026-12-17",
    entrees: [
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "White Cheese Mac & Cheese", tags: ["cheese", "refined"] },
      { name: "Wild Mike's Personal Cheese Pizza", tags: ["cheese", "refined"] },
      { name: "Wild Mike's Personal Pepperoni Pizza", tags: ["cheese", "refined", "processed"] },
    ],
  },
  {
    date: "2026-12-18",
    entrees: [
      { name: "Bone-In Chicken Wings", tags: ["protein", "fried"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Homemade Chili", tags: ["beans", "vegetables"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-21",
    entrees: [
      { name: "Chicken Bowl", tags: ["protein", "vegetables"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Spicy Chicken Sandwich", tags: ["protein", "fried", "refined"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-22",
    entrees: [
      { name: "Cheese Stuffed Breadsticks w/ Garlic Herb Seasoning", tags: ["cheese", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Walking Taco", tags: ["protein", "beans", "vegetables", "processed", "refined"] },
    ],
  },
  {
    date: "2026-12-23",
    entrees: [
      { name: "Baked Potato served with ham, cheese, and/or chili", tags: ["vegetables", "processed", "cheese"] },
      { name: "Chicken Tenders", tags: ["protein", "fried"] },
      { name: "Diced Ham", tags: ["protein", "processed"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Homemade Chili", tags: ["beans", "vegetables"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-24",
    entrees: [
      { name: "Big Daddy's Four Cheese Pizza", tags: ["cheese", "refined"] },
      { name: "Big Daddy's Pepperoni Pizza", tags: ["cheese", "refined", "processed"] },
      { name: "Breaded Chicken Drumstick", tags: ["protein", "fried"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
  {
    date: "2026-12-25",
    entrees: [
      { name: "Cheesy Bosco Sticks", tags: ["cheese", "refined"] },
      { name: "Chicken Parmesan with Rotini Noodles", tags: ["protein", "cheese", "refined"] },
      { name: "Grape Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
      { name: "Strawberry Uncrustable Entree w/ String Cheese and Crackers", tags: ["protein"] },
    ],
  },
];

const tagPoints = {
  protein: 6,
  beans: 10,
  vegetables: 8,
  wholeGrain: 8,
  fruit: 6,
  fried: -10,
  cheese: -8,
  processed: -6,
  refined: -5,
  sweet: -8,
};

const menuGrid = document.querySelector("#menu-grid");
const searchInput = document.querySelector("#search");
const emptyState = document.querySelector("#empty-state");
const sortButtons = [...document.querySelectorAll("[data-sort]")];
const methodDialog = document.querySelector("#method-dialog");
const voteStatus = document.querySelector("#vote-status");
const RATING_STORAGE_KEY = "lunchboard.student-ratings.v1";
const studentRatings = JSON.parse(window.localStorage.getItem(RATING_STORAGE_KEY) || "{}");
let activeSort = Object.keys(studentRatings).length > 0 ? "student" : "rank";

const getScore = (entree) => {
  if (!entree.tags.length) return null;
  const score = 60 + entree.tags.reduce((total, tag) => total + tagPoints[tag], 0);
  return Math.max(35, Math.min(90, score));
};

const ratedDays = menuDays.map((day) => {
  const entrees = day.entrees.filter((entree) => !/uncrustable/i.test(entree.name));
  const ratedEntrees = entrees
    .map((entree) => ({ ...entree, score: getScore(entree) }))
    .filter((entree) => entree.score !== null)
    .sort((a, b) => b.score - a.score);
  return { ...day, entrees, ratedEntrees, best: ratedEntrees[0] };
});

const byRank = [...ratedDays].sort((a, b) => b.best.score - a.best.score || a.date.localeCompare(b.date));
const ranks = new Map(byRank.map((day, index) => [day.date, index + 1]));
const averageScore = Math.round(ratedDays.reduce((sum, day) => sum + day.best.score, 0) / ratedDays.length);
const topDay = byRank[0];

const formatDate = (dateString) => {
  const date = new Date(`${dateString}T12:00:00`);
  return {
    day: date.toLocaleDateString("en-US", { weekday: "long" }),
    label: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    number: date.toLocaleDateString("en-US", { day: "2-digit" }),
  };
};

const scoreDescription = (score) => {
  if (score >= 78) return "Stronger balance";
  if (score >= 65) return "Good balance";
  if (score >= 55) return "Some balance";
  return "Treat-day mix";
};

const summary = document.querySelector("#summary");
summary.innerHTML = `
  <div class="summary-card">
    <span class="summary-icon" aria-hidden="true">▤</span>
    <div><p class="summary-value">${ratedDays.length}</p><p class="summary-label">published lunch days</p></div>
  </div>
  <div class="summary-card">
    <span class="summary-icon orange" aria-hidden="true">↗</span>
    <div><p class="summary-value">${topDay.best.score}<small>/100</small></p><p class="summary-label">top estimated balance · ${formatDate(topDay.date).label}</p></div>
  </div>
  <div class="summary-card">
    <span class="summary-icon yellow" aria-hidden="true">◷</span>
    <div><p class="summary-value">${averageScore}<small>/100</small></p><p class="summary-label">average estimated balance</p></div>
  </div>
`;

const createCard = (day, rank) => {
  const date = formatDate(day.date);
  const nutritionRank = ranks.get(day.date);
  const displayedRank = activeSort === "date" ? nutritionRank : rank;
  const rankType = activeSort === "student" ? "Student rank" : "Nutrition rank";
  const entries = day.entrees.map((entree) => `<li>${entree.name}</li>`).join("");
  const isTop = displayedRank === 1;
  const isLow = day.best.score < 55;
  const rating = studentRatings[day.date] || 0;
  const starButtons = Array.from({ length: 5 }, (_, index) => {
    const value = index + 1;
    const selected = value <= rating;
    return `
      <button
        class="star-button${selected ? " is-selected" : ""}"
        type="button"
        data-rating="${value}"
        aria-label="${value} star${value === 1 ? "" : "s"} for ${day.best.name}"
        aria-pressed="${rating === value}"
      >★</button>
    `;
  }).join("");
  const card = document.createElement("article");
  card.className = `menu-card${isTop ? " is-top" : ""}`;
  card.dataset.searchText = `${date.day} ${date.label} ${day.entrees.map((item) => item.name).join(" ")}`.toLowerCase();
  card.innerHTML = `
    <div class="card-topline">
      <div class="date-label">
        <span class="date-number">${date.number}</span>
        <span><span class="day-name">${date.day}</span><br />${date.label}, 2026</span>
      </div>
      <div class="score-box">
        <span class="score-number">${day.best.score}<small>/100</small></span>
        <span class="score-meter" aria-hidden="true"><span style="width:${day.best.score}%"></span></span>
        <span class="rank-pill${isLow ? " low" : ""}" title="${rankType}" aria-label="${rankType} ${displayedRank}">#${displayedRank}${isTop ? " ★" : ""}</span>
      </div>
    </div>
    <h3>${day.best.name}</h3>
    <p class="dish-caption">${scoreDescription(day.best.score)} · best-scoring listed entrée</p>
    <div class="rating-row" role="group" aria-label="Rate ${day.best.name}">
      <span class="rating-label">Your rating</span>
      <div class="star-buttons">${starButtons}</div>
      <span class="rating-feedback">${rating ? `${rating}/5 saved` : "Not rated"}</span>
    </div>
    <button class="choice-toggle" type="button" aria-expanded="false">
      <span>See all ${day.entrees.length} lunch choices</span>
      <span class="toggle-chevron" aria-hidden="true">⌄</span>
    </button>
    <ul class="choice-list" hidden>${entries}</ul>
    <div class="card-footer">
      <span class="score-label">Estimated nutrition balance</span>
      <a class="source-day-link" href="https://www.schoolcafe.com/WCSDNutrition/menus" target="_blank" rel="noreferrer">Nutrition facts ↗</a>
    </div>
  `;
  const toggle = card.querySelector(".choice-toggle");
  const list = card.querySelector(".choice-list");
  card.querySelectorAll(".star-button").forEach((button) => {
    button.addEventListener("click", () => {
      const nextRatings = { ...studentRatings, [day.date]: Number(button.dataset.rating) };
      try {
        window.localStorage.setItem(RATING_STORAGE_KEY, JSON.stringify(nextRatings));
      } catch (error) {
        console.error("Unable to save the lunch rating in this browser.", error);
        voteStatus.textContent = "Could not save your rating. Check this browser’s storage settings and try again.";
        return;
      }
      Object.assign(studentRatings, nextRatings);
      activeSort = "student";
      updateSortButtons();
      voteStatus.textContent = `Your ${date.label} rating is saved on this device. Student rankings updated.`;
      renderMenu();
    });
  });
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.querySelector("span").textContent = expanded
      ? `See all ${day.entrees.length} lunch choices`
      : "Hide lunch choices";
    list.hidden = expanded;
  });
  return card;
};

const updateSortButtons = () => {
  sortButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.sort === activeSort);
  });
};

const renderMenu = () => {
  const query = searchInput.value.trim().toLowerCase();
  const days = activeSort === "date"
    ? [...ratedDays].sort((a, b) => a.date.localeCompare(b.date))
    : activeSort === "student"
      ? [...ratedDays].sort((a, b) => {
        const ratingDifference = (studentRatings[b.date] || 0) - (studentRatings[a.date] || 0);
        return ratingDifference || b.best.score - a.best.score || a.date.localeCompare(b.date);
      })
      : byRank;
  const ranksForView = new Map(days.map((day, index) => [day.date, index + 1]));
  const visibleDays = days.filter((day) => {
    const searchText = `${formatDate(day.date).day} ${formatDate(day.date).label} ${day.entrees.map((item) => item.name).join(" ")}`.toLowerCase();
    return searchText.includes(query);
  });
  menuGrid.replaceChildren(...visibleDays.map((day) => createCard(day, ranksForView.get(day.date))));
  emptyState.hidden = visibleDays.length > 0;
};

sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeSort = button.dataset.sort;
    updateSortButtons();
    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);
document.querySelector("#method-button").addEventListener("click", () => methodDialog.showModal());
methodDialog.addEventListener("click", (event) => {
  if (event.target === methodDialog) methodDialog.close();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

updateSortButtons();
renderMenu();
