const searchButton = document.querySelector(".search-circle");
const searchForm = document.querySelector(".site-search");
const searchInput = document.querySelector(".site-search-input");
const closeButton = document.querySelector(".site-search-close");
const searchStatus = document.querySelector(".search-status");
const searchableItems = [
  ...document.querySelectorAll(
    ".topic-card, .featured-card, .trend-card, .article-row",
  ),
];

function filterContent() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let matchCount = 0;

  searchableItems.forEach((item) => {
    const isMatch = !query || item.textContent.toLocaleLowerCase().includes(query);
    item.classList.toggle("is-search-hidden", !isMatch);
    matchCount += Number(isMatch);
  });

  searchStatus.textContent = query
    ? `${matchCount} result${matchCount === 1 ? "" : "s"} found.`
    : "";
}

function openSearch() {
  searchForm.hidden = false;
  searchButton.setAttribute("aria-expanded", "true");
  searchButton.setAttribute("aria-label", "Close search");
  searchInput.focus();
}

function closeSearch() {
  searchForm.hidden = true;
  searchButton.setAttribute("aria-expanded", "false");
  searchButton.setAttribute("aria-label", "Open search");
  searchButton.focus();
}

searchButton.addEventListener("click", () => {
  if (searchForm.hidden) {
    openSearch();
  } else {
    closeSearch();
  }
});

closeButton.addEventListener("click", closeSearch);
searchInput.addEventListener("input", filterContent);
searchForm.addEventListener("submit", (event) => event.preventDefault());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !searchForm.hidden) {
    closeSearch();
  }
});
