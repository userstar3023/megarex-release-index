(function () {
  const releases = window.MRX_RELEASES || [];
  const grid = document.querySelector("#album-grid");
  const template = document.querySelector("#album-template");
  const search = document.querySelector("#search");
  const sort = document.querySelector("#sort");
  const empty = document.querySelector("#empty");
  const resultCount = document.querySelector("#result-count");
  const summary = document.querySelector("#active-summary");
  let typeFilter = "all";
  let linkFilter = "all";

  const colors = [
    ["#c7ff2f", "#31e7ff"], ["#ff4eb8", "#7a5cff"], ["#ff713d", "#ffd42f"],
    ["#31e7ff", "#4661ff"], ["#afffda", "#ff4eb8"], ["#f4efda", "#a785ff"]
  ];

  const normalize = value => String(value || "").toLocaleLowerCase().normalize("NFKC");
  const catalogNumber = value => Number((value || "MRX-9999").match(/\d+/)?.[0] || 9999);
  const shortCode = release => {
    const words = release.title.replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(/\s+/);
    return words.length > 2 ? words.slice(0, 3).map(x => x[0]).join("") : words.join(" ").slice(0, 15);
  };

  function filtered() {
    const q = normalize(search.value);
    const terms = q.split(/\s+/).filter(Boolean);
    let list = releases.filter(item => {
      const haystack = normalize([item.title, item.artist, item.series, item.catalog, item.year].join(" "));
      return (typeFilter === "all" || item.type === typeFilter)
        && (linkFilter === "all" || item.linkType === linkFilter)
        && terms.every(term => haystack.includes(term));
    });
    if (sort.value === "newest") list.sort((a,b) => (b.year || 0) - (a.year || 0) || b.index - a.index);
    if (sort.value === "title") list.sort((a,b) => a.title.localeCompare(b.title, "ko"));
    if (sort.value === "catalog") list.sort((a,b) => catalogNumber(a.catalog) - catalogNumber(b.catalog) || a.index - b.index);
    return list;
  }

  function card(item) {
    const node = template.content.firstElementChild.cloneNode(true);
    const palette = colors[(item.index - 1) % colors.length];
    node.dataset.link = item.linkType;
    node.style.setProperty("--cover-a", palette[0]);
    node.style.setProperty("--cover-b", palette[1]);
    node.querySelector(".cover-code").textContent = shortCode(item);
    node.querySelector(".cover-index").textContent = item.catalog || String(item.index).padStart(3, "0");
    const cover = node.querySelector(".cover");
    const coverImage = node.querySelector(".cover-image");
    const coverSource = node.querySelector(".cover-source");
    if (item.cover) {
      cover.classList.add("has-cover");
      coverImage.src = item.cover;
      coverImage.alt = `${item.title} 앨범 커버`;
      coverSource.href = item.coverPage;
      coverSource.title = `${item.coverSource} 수록 페이지`;
      coverImage.addEventListener("error", () => {
        cover.classList.remove("has-cover");
        coverImage.removeAttribute("src");
        coverImage.alt = "";
      }, {once: true});
    } else {
      coverImage.remove();
      coverSource.remove();
    }
    node.querySelector(".type").textContent = item.type;
    node.querySelector(".year").textContent = item.year || "YEAR N/A";
    node.querySelector("h3").textContent = item.title;
    node.querySelector(".artist").textContent = item.artist;
    node.querySelector(".series").textContent = item.series || "MEGAREX RELEASE";
    const play = node.querySelector(".play");
    play.href = item.youtube;
    play.setAttribute("aria-label", `${item.title} ${item.linkType === "direct" ? "재생목록 열기" : "YouTube에서 검색"}`);
    node.querySelector(".play-label").textContent = item.linkType === "direct" ? "PLAYLIST" : "YOUTUBE SEARCH";
    node.querySelector(".copy").addEventListener("click", async event => {
      try {
        await navigator.clipboard.writeText(`${item.title} — ${item.artist}`);
        event.currentTarget.textContent = "✓";
        setTimeout(() => event.currentTarget.textContent = "⧉", 1200);
      } catch (_) {
        event.currentTarget.textContent = "!";
      }
    });
    return node;
  }

  function render() {
    const list = filtered();
    grid.replaceChildren(...list.map(card));
    resultCount.textContent = list.length;
    empty.hidden = list.length !== 0;
    const typeText = typeFilter === "all" ? "전체 유형" : typeFilter;
    const linkText = linkFilter === "all" ? "모든 링크" : linkFilter === "direct" ? "직접 재생목록" : "검색 필요";
    summary.textContent = `${typeText} / ${linkText}${search.value ? ` / “${search.value}”` : ""}`;
  }

  document.querySelector("#total-count").textContent = releases.length;
  document.querySelector("#playlist-count").textContent = releases.filter(x => x.linkType === "direct").length;
  document.querySelector("#series-count").textContent = new Set(releases.map(x => x.series)).size;

  document.querySelector("#type-filters").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]"); if (!button) return;
    typeFilter = button.dataset.filter;
    event.currentTarget.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === button));
    render();
  });
  document.querySelector("#link-filters").addEventListener("click", event => {
    const button = event.target.closest("[data-link]"); if (!button) return;
    linkFilter = button.dataset.link;
    event.currentTarget.querySelectorAll("button").forEach(x => x.classList.toggle("active", x === button));
    render();
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  document.addEventListener("keydown", event => {
    if (event.key === "/" && document.activeElement !== search) { event.preventDefault(); search.focus(); }
    if (event.key === "Escape" && document.activeElement === search) { search.value = ""; search.blur(); render(); }
  });
  render();
})();
