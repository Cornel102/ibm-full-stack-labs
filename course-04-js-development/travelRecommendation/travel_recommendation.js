const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const resultsDiv = document.getElementById("results");

let recommendationsData = null;

async function loadRecommendations() {
  try {
    const res = await fetch("travel_recommendation_api.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    recommendationsData = await res.json();
  } catch (err) {
    console.error(err);
    resultsDiv.innerHTML =
      '<p class="status-msg">Unable to load recommendations. Open this page with Live Server in VS Code.</p>';
  }
}

function getMatches(rawQuery) {
  if (!recommendationsData) return [];
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  if (q.includes("beach")) return recommendationsData.beaches || [];
  if (q.includes("temple")) return recommendationsData.temples || [];
  if (q === "country" || q === "countries") {
    return (recommendationsData.countries || []).flatMap((c) => c.cities || []);
  }
  const country = (recommendationsData.countries || []).find(
    (c) => c.name.toLowerCase() === q
  );
  return country ? country.cities || [] : [];
}

function renderCards(items, query) {
  if (!items.length) {
    resultsDiv.innerHTML = `<p class="status-msg">No results for "${query}". Try beach, temple, country, Australia, Japan, or Brazil.</p>`;
    return;
  }

  resultsDiv.innerHTML = items
    .map(
      (item) => `
    <article class="result-card">
      <img src="${item.imageUrl}" alt="${item.name}" />
      <div class="card-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `
    )
    .join("");
}

function handleSearch() {
  const q = searchInput.value.trim();
  if (!q) {
    resultsDiv.innerHTML =
      '<p class="status-msg">Please enter a keyword (e.g., beach, temple, country).</p>';
    return;
  }
  renderCards(getMatches(q), q);
}

searchBtn.addEventListener("click", handleSearch);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    handleSearch();
  }
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  resultsDiv.innerHTML = "";
});

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for reaching out!");
    contactForm.reset();
  });
}

loadRecommendations();