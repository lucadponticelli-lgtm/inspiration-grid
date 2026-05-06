(() => {
  const grid = document.getElementById("grid");
  const tagBar = document.getElementById("tag-bar");
  const searchInput = document.getElementById("search");
  const countEl = document.getElementById("count");

  let activeTag = "all";

  function allTags() {
    const set = new Set();
    SITES.forEach(s => s.tags.forEach(t => set.add(t)));
    return ["all", ...Array.from(set).sort()];
  }

  function screenshotUrl(url) {
    return `https://image.thum.io/get/width/600/crop/400/noanimate/${url}`;
  }

  function faviconUrl(url) {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
  }

  function renderTags() {
    tagBar.innerHTML = "";
    allTags().forEach(tag => {
      const btn = document.createElement("button");
      btn.className = "tag-btn" + (tag === activeTag ? " active" : "");
      btn.textContent = tag;
      btn.addEventListener("click", () => {
        activeTag = tag;
        renderTags();
        renderGrid();
      });
      tagBar.appendChild(btn);
    });
  }

  function filtered() {
    const query = searchInput.value.toLowerCase().trim();
    return SITES.filter(s => {
      const matchTag = activeTag === "all" || s.tags.includes(activeTag);
      const matchSearch = !query ||
        s.name.toLowerCase().includes(query) ||
        s.tags.some(t => t.includes(query)) ||
        (s.description || "").toLowerCase().includes(query);
      return matchTag && matchSearch;
    });
  }

  function renderGrid() {
    const sites = filtered();
    countEl.textContent = `${sites.length} site${sites.length !== 1 ? "s" : ""}`;

    grid.innerHTML = "";
    sites.forEach((site, i) => {
      const card = document.createElement("a");
      card.className = "card";
      card.href = site.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.style.animationDelay = `${i * 30}ms`;

      card.innerHTML = `
        <div class="card-thumb">
          <img
            src="${screenshotUrl(site.url)}"
            alt="${site.name}"
            loading="lazy"
            onerror="this.parentElement.classList.add('thumb-error')"
          />
          <div class="card-overlay">
            <span class="card-domain">${new URL(site.url).hostname}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-header">
            <img class="favicon" src="${faviconUrl(site.url)}" alt="" width="16" height="16" />
            <span class="card-name">${site.name}</span>
          </div>
          ${site.description ? `<p class="card-desc">${site.description}</p>` : ""}
          <div class="card-tags">
            ${site.tags.map(t => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
      `;

      grid.appendChild(card);
    });

    if (sites.length === 0) {
      grid.innerHTML = `<div class="empty">No results found</div>`;
    }
  }

  searchInput.addEventListener("input", renderGrid);

  renderTags();
  renderGrid();
})();
