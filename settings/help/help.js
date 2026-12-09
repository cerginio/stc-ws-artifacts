
// flatten + sort by tag (group by tags)
const items = Object.entries(data).map(([key, val]) => ({ id: key, ...val }));
items.sort((a, b) => {
    const tagA = a.tag ? a.tag.join(",") : "";
    const tagB = b.tag ? b.tag.join(",") : "";
    return tagA.localeCompare(tagB);
});

let currentPage = 1;
let pageSize = 20;
let searchQuery = "";
let selectedTags = new Set();

const searchInput = document.getElementById("searchInput");
const pageSizeSelect = document.getElementById("pageSize");
const cardsContainer = document.getElementById("cardsContainer");
const pagination = document.getElementById("pagination");
const tagFilter = document.getElementById("tagFilter");

// populate tag chips from data (no modifier keys required)
(function populateTagFilter(){
  const allTags = Array.from(new Set(items.flatMap(it => Array.isArray(it.tag) ? it.tag : []))).sort((a,b)=>a.localeCompare(b));
  tagFilter.innerHTML = allTags.map(t => `
    <label class="tag-chip">
      <input type="checkbox" value="${t}" />
      <span>${t}</span>
    </label>
  `).join("");
})();


function render() {
    let filtered = items
    .filter(it => it.tag.length > 0)
    .filter(it =>
        it.title.toLowerCase().includes(searchQuery.toLowerCase())
    );


    if (selectedTags.size > 0) {
        // OR logic: include item if it has at least one of the selected tags
        filtered = filtered.filter(it => Array.isArray(it.tag) && it.tag.some(t => selectedTags.has(t)));
    }

    const totalPages = Math.ceil(filtered.length / pageSize);
    if (currentPage > totalPages) currentPage = totalPages || 1;
    const start = (currentPage - 1) * pageSize;
    const pageItems = filtered.slice(start, start + pageSize);

    cardsContainer.innerHTML = pageItems.map(it => `
        <div class="card">
            ${it.icon}
            <h3>${it.title}</h3>
            <p>${it.desc}</p>
            <div class="tags">
                ${it.tag.map(t => `<span class="tag">${t}</span>`).join("")}
            </div>
        </div>
    `).join("");

    // pagination controls
    pagination.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;
        if (i === currentPage) btn.classList.add("active");
        btn.addEventListener("click", () => { currentPage = i; render(); });
        pagination.appendChild(btn);
    }

    
}

searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    currentPage = 1;
    render();
});

pageSizeSelect.addEventListener("change", e => {
    pageSize = parseInt(e.target.value, 10);
    currentPage = 1;
    render();
});


// checkbox group change => update selectedTags and render
// (event delegation so future tags work too)
tagFilter.addEventListener("change", () => {
    selectedTags = new Set(Array.from(tagFilter.querySelectorAll('input[type="checkbox"]:checked')).map(i => i.value));
    currentPage = 1;
    render();
});

// initial render
render();