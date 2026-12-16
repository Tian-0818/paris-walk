(() => {
  "use strict";

  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const pad = number => String(number).padStart(2, "0");
  const plate = (n, small = false) => `media/plates/plate-${pad(n)}${small ? "-sm" : ""}.webp`;
  const at = n => filmShots[n - 1];
  const dict = [
    ["data-en", "textContent"],
    ["data-en-label", "aria-label"],
    ["data-en-alt", "alt"]
  ].flatMap(([attr, key]) => all(`[${attr}]`).map(node => {
    const zh = key === "textContent" ? node.textContent : node.getAttribute(key);
    return {node, key, values: [zh, node.getAttribute(attr)]};
  }));
  let lang = 0;
  try { lang = localStorage.getItem("parisWalk.language") === "en" ? 1 : 0; } catch {}
  const t = pair => pair[lang];
  function choose(node, peers) {
    for (const peer of peers) peer.setAttribute("aria-pressed", String(peer === node));
  }

  const mast = one("#mast");
  const menu = one("#menu");
  const nav = all("#nav a");
  const sections = nav.map(link => one(link.hash));
  function toggleMenu(open) {
    mast.classList.toggle("expanded", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", t(open ? ["关闭导航", "Close menu"] : ["展开导航", "Open menu"]));
  }
  function markChapter() {
    mast.classList.toggle("solid", window.scrollY > 24);
    const line = window.innerHeight * .33;
    const atBottom = Math.ceil(window.innerHeight + scrollY) >= document.documentElement.scrollHeight;
    const current = atBottom ? sections.length - 1 : sections.reduce((index, section, i) =>
      section.getBoundingClientRect().top <= line ? i : index, 0);
    nav.forEach((link, i) => {
      if (current === i) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  menu.addEventListener("click", event => {
    const open = !mast.classList.contains("expanded");
    toggleMenu(open);
    if (open && event.detail === 0) nav[0].focus({preventScroll: true});
  });
  mast.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
  document.addEventListener("click", e => { if (!mast.contains(e.target)) toggleMenu(false); });
  mast.addEventListener("focusout", e => { if (e.relatedTarget && !mast.contains(e.relatedTarget)) toggleMenu(false); });
  addEventListener("resize", () => {
    if (innerWidth > 680) toggleMenu(false);
    markChapter();
  });
  let dirty = false;
  addEventListener("scroll", () => {
    if (!dirty) requestAnimationFrame(() => { markChapter(); dirty = false; });
    dirty = true;
  }, {passive: true});

  // Two image layers keep the outgoing view visible until the next is decoded.
  const covers = all(".previews button");
  const frames = all(".hero-still");
  const viewpoints = [
    ["Cour Napoléon", "18%", "34%", "50%"],
    ["La fontaine", "12%", "22%", "52%"],
    ["Le grand escalier", "8%", "24%", "52%"],
    ["Jardin des Tuileries", "18%", "30%", "52%"]
  ];
  let slide = 0;
  let generation = 0;
  async function showCover(number) {
    const index = (number + covers.length) % covers.length;
    const pass = ++generation;
    slide = index;
    const current = one(".hero-still.active");
    const code = covers[index].dataset.shot;
    if (current.dataset.cover === code) return;
    const next = frames.find(node => node !== current);
    const source = next.parentNode.querySelector("source");
    const [label, x, tablet, phone] = viewpoints[index];
    source.srcset = index ? plate(+code) : "media/cour.webp";
    next.src = plate(+code);
    next.dataset.cover = code;
    next.style.setProperty("--x", x);
    next.style.setProperty("--tablet-x", tablet);
    next.style.setProperty("--phone-x", phone);
    next.style.setProperty("--portrait-x", phone);
    try { await next.decode(); }
    catch {
      if (generation !== pass) return;
      next.src = source.srcset = plate(+code, true);
      try { await next.decode(); } catch { return; }
    }
    if (generation !== pass) return;
    next.classList.add("active");
    current.classList.remove("active");
    one("#place").textContent = label;
    one("#slide-num").textContent = pad(index + 1);
    one(".line").style.setProperty("--progress", (index + 1) * 25 + "%");
    choose(covers[index], covers);
  }
  function useArrowKeys(group, items, act) {
    group.addEventListener("keydown", event => {
      const index = items.indexOf(event.target);
      if (index < 0 || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 :
        (index + direction + items.length) % items.length;
      items[next].focus({preventScroll: true});
      act(next);
    });
  }
  function swipe(node, handler) {
    let point;
    node.addEventListener("touchstart", e => {
      point = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive: true});
    node.addEventListener("touchend", e => {
      if (!point) return;
      const dx = point.clientX - e.changedTouches[0].clientX;
      const dy = point.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.65) handler(Math.sign(dx));
      point = null;
    }, {passive: true});
    node.addEventListener("touchcancel", () => { point = null; });
  }
  covers.forEach((button, i) => button.addEventListener("click", () => showCover(i)));
  useArrowKeys(one(".previews"), covers, showCover);
  swipe(one(".hero"), delta => showCover(slide + delta));

  const filters = all("#filters button");
  const collections = {
    selection: [3, 9, 13, 15],
    louvre: filmShots.slice(1, 12).map(s => s.number),
    garden: [13, 14, 15],
    all: filmShots.map(s => s.number)
  };
  const aims = {2: "56%", 4: "45%", 6: "32%", 11: "43%", 13: "33%", 14: "74%"};
  let filter = "selection";
  const viewer = one("#viewer");
  const cinema = one("#cinema");
  const grid = one("#plates");
  let selected = 1;
  let previousTrigger;
  function showPlates(key) {
    filter = key;
    choose(filters.find(b => b.dataset.filter === key), filters);
    const fragment = document.createDocumentFragment();
    for (const n of collections[key]) {
      const shot = at(n);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "plate";
      button.dataset.number = n;
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-labelledby", "caption-" + n);
      button.innerHTML = `<span class="crop">
        <img src="${plate(n, true)}" srcset="${plate(n, true)} ${[2,4,9,15].includes(n) ? 1080 : 800}w, ${plate(n)} ${[2,4,9,15].includes(n) ? 2400 : 1920}w"
          sizes="(max-width:680px) 90vw, (max-width:1700px) 56vw, 910px" loading="lazy" decoding="async" width="1920" height="804" alt="">
        <svg class="icon" aria-hidden="true"><use href="#i-arrows-out"></use></svg>
      </span>
      <span class="caption" id="caption-${n}"><span class="id">${pad(n)}</span><span class="name"></span><time datetime="PT${shot.start}S">${shot.timecode}</time></span>`;
      button.querySelector(".name").textContent = t(shot.title);
      button.querySelector("img").alt = t(shot.alt);
      button.style.setProperty("--aim", aims[n] || "50%");
      button.addEventListener("click", () => {
        previousTrigger = button;
        history.pushState({layer: "still"}, "", "#shot-" + pad(n));
        showShot(n);
      });
      fragment.append(button);
    }
    grid.replaceChildren(fragment);
    markChapter();
  }
  filters.forEach(button => button.addEventListener("click", () => showPlates(button.dataset.filter)));
  useArrowKeys(one("#filters"), filters, i => showPlates(filters[i].dataset.filter));

  function showShot(n) {
    selected = n;
    const shot = at(n);
    const photo = one("#photo");
    photo.src = plate(n);
    photo.alt = t(shot.alt);
    one("#shot-count").textContent = pad(n) + "   /   " + filmShots.length;
    one("#shot-title").textContent = t(shot.title);
    const optics = shot.lens
      ? [Number(shot.lens.toFixed(1)) + " mm", "ƒ/" + Number(shot.aperture.toFixed(1))]
      : [t(["Blender 视口", "Blender viewport"])];
    one("#shot-info").textContent = [shot.timecode, ...optics].join("　·　");
    one("#shot-prose").textContent = t(shot.description);
    if (!viewer.open) viewer.showModal();
    viewer.scrollTop = 0;
  }
  function move(delta) {
    const order = collections[filter].includes(selected) && filter !== "selection" ? collections[filter] : collections.all;
    const next = order[(order.indexOf(selected) + delta + order.length) % order.length];
    history.replaceState(history.state, "", "#shot-" + pad(next));
    showShot(next);
  }
  one("#prev").addEventListener("click", () => move(-1));
  one("#next").addEventListener("click", () => move(1));
  swipe(one(".lightbox"), move);
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (viewer.open && !cinema.open && ["ArrowRight", "ArrowLeft"].includes(event.key)) {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
    if (event.key === "Escape" && mast.classList.contains("expanded")) {
      toggleMenu(false);
      menu.focus();
    }
  });

  // Each pair shares a camera and canvas. Keep both sides on the same crop.
  const comparisons = {
    cut: {
      labels: [["Blender 视口", "Viewport"], ["最终渲染", "Final render"]],
      alt: [["Blender 视口中组装好的庭院", "The assembled courtyard in the Blender viewport"],
            ["同一机位，卢浮宫夜景的第一帧", "The first rendered frame from the same camera"]],
      note: ["第 144 帧与第 145 帧。相机留在原位，玻璃亮起来，石板上多了一层倒影。",
             "Frames 144 and 145. The camera holds still as the glass lights up and the paving catches the reflections."],
      time: 4, split: 44
    },
    sully: {
      labels: [["基础模型", "Base model"], ["雕刻细化", "Carved detail"]],
      alt: [["苏利馆的基础屋脊模型", "The original roof of the Sully Wing"],
            ["加入女像柱、檐饰和金属收边的屋脊", "Caryatids and decorative detail beneath the roof"]],
      note: ["同一束侧光落在苏利馆的屋脊。八尊女像柱的衣褶、檐饰和金属收边，在石面上投下不同深浅的阴影。",
             "Under the same raking light, the garments of eight caryatids, stone mouldings and metal seams cast new shadows across the Sully Wing."],
      time: 18.75, split: 50
    },
    bronze: {
      labels: [["初始造型", "Earlier model"], ["风化与鎏金", "Patina and gilding"]],
      alt: [["卡鲁塞尔凯旋门上原有的马匹及车轮", "The first model of the horses on the Carrousel arch"],
            ["完成铜绿与鎏金处理后的御者、车架和羽翼", "The completed figure, chariot and gilded wings"]],
      note: ["镜头退到卡鲁塞尔凯旋门上方。青铜的凹处留着铜绿，光滑的衣褶边缘与鎏金羽翼接住日光。",
             "Above the Carrousel arch, verdigris settles in the recesses of the bronze while the ridges of the drapery and gilded feathers catch the sun."],
      time: 42.75, split: 50
    }
  };
  const studies = all("#studies button");
  const comparison = one("#comparison");
  const slider = one("#split");
  let study = "cut";
  function updateSplit() {
    const n = Number(slider.value);
    const [a, b] = [one("#label-a"), one("#label-b")];
    comparison.style.setProperty("--split", n + "%");
    a.style.visibility = n * comparison.clientWidth / 100 < a.offsetWidth + 34 ? "hidden" : "visible";
    b.style.visibility = (100 - n) * comparison.clientWidth / 100 < b.offsetWidth + 34 ? "hidden" : "visible";
    slider.setAttribute("aria-valuetext", `${a.textContent} ${n}%, ${b.textContent} ${100 - n}%`);
  }
  function changeStudy(key, reset = true) {
    study = key;
    const config = comparisons[key];
    choose(studies.find(button => button.dataset.study === key), studies);
    ["a", "b"].forEach((side, i) => {
      const element = one(i ? "#after" : "#before");
      element.src = `media/compare/${key}-${side}.webp`;
      element.alt = t(config.alt[i]);
      one("#label-" + side).textContent = t(config.labels[i]);
    });
    one("#study-note").textContent = t(config.note);
    comparison.style.setProperty("--ratio", key === "cut" ? "160 / 67" : "2");
    if (reset) slider.value = config.split;
    updateSplit();
  }
  studies.forEach(button => button.addEventListener("click", () => changeStudy(button.dataset.study)));
  useArrowKeys(one("#studies"), studies, i => changeStudy(studies[i].dataset.study));
  slider.addEventListener("input", updateSplit);
  new ResizeObserver(updateSplit).observe(comparison);

  const movie = one("#movie");
  const chapters = all(".chapters button");
  const errorPanel = one(".play-error");
  let requestedTime = 0;
  let playId = 0;
  function showChapter() {
    const n = movie.currentTime >= 48 ? 2 : movie.currentTime >= 6 ? 1 : 0;
    choose(chapters[n], chapters);
  }
  function showError() {
    if (cinema.open) errorPanel.hidden = false;
  }
  function playMovie(start) {
    requestedTime = start;
    const id = ++playId;
    errorPanel.hidden = true;
    if (!cinema.open) cinema.showModal();
    if (movie.error) movie.load();
    if (movie.readyState >= 1) movie.currentTime = start;
    else movie.addEventListener("loadedmetadata", () => {
      if (id === playId && cinema.open) movie.currentTime = start;
    }, {once: true});
    choose(chapters[start < 6 ? 0 : start < 48 ? 1 : 2], chapters);
    movie.play().catch(error => {
      if (id === playId && error.name !== "AbortError" && error.name !== "NotAllowedError") showError();
    });
  }
  function openMovie(time) {
    history.pushState({layer: "movie", time, parent: history.state?.layer || null}, "");
    playMovie(time);
  }
  movie.addEventListener("error", showError);
  movie.addEventListener("timeupdate", showChapter);
  movie.addEventListener("seeked", showChapter);
  function stopMovie() {
    if (!cinema.open) return;
    playId++;
    movie.pause();
    cinema.close();
  }
  one("#retry").addEventListener("click", () => playMovie(requestedTime));
  one("#play").addEventListener("click", () => openMovie(0));
  one("#play-from").addEventListener("click", () => openMovie(at(selected).start));
  one("#study-play").addEventListener("click", () => openMovie(comparisons[study].time));
  chapters.forEach(button => button.addEventListener("click", () => playMovie(+button.dataset.time)));

  function applyLanguage() {
    document.documentElement.lang = lang ? "en" : "zh-Hans";
    document.title = t(["Paris Walk · 巴黎街头取景 | Tian BU", "Paris Walk · A film by Tian BU"]);
    dict.forEach(({node, key, values}) => {
      if (key === "textContent") node.textContent = t(values);
      else node.setAttribute(key, t(values));
    });
    one("#language").setAttribute("aria-label", t(["中 / EN · Switch to English", "中 / EN · 切换至中文"]));
    toggleMenu(mast.classList.contains("expanded"));
    showPlates(filter);
    changeStudy(study, false);
    if (viewer.open) showShot(selected);
  }
  one("#language").addEventListener("click", () => {
    lang = 1 - lang;
    try { localStorage.setItem("parisWalk.language", lang ? "en" : "zh"); } catch {}
    applyLanguage();
  });

  // One history entry per dialog, even after stepping through several photographs.
  function readShot() {
    const match = /^#shot-(\d{1,2})$/.exec(location.hash);
    return match && at(+match[1]) ? +match[1] : null;
  }
  function returnToGrid() {
    if (viewer.open) viewer.close();
    if (previousTrigger?.isConnected) previousTrigger.focus({preventScroll: true});
    previousTrigger = null;
  }
  function restore() {
    const n = readShot();
    if (history.state?.layer !== "movie") stopMovie();
    if (n) {
      if (!viewer.open || selected !== n) showShot(n);
    } else returnToGrid();
    if (history.state?.layer === "movie" && !cinema.open) playMovie(history.state.time);
  }
  function dismiss(dialog) {
    if (dialog === cinema) movie.pause();
    if (history.state?.layer === (dialog === cinema ? "movie" : "still")) history.back();
    else if (dialog === viewer) {
      history.replaceState(null, "", "#stills");
      returnToGrid();
      one("#stills").scrollIntoView({behavior: "instant"});
      one("#filters [aria-pressed=true]").focus({preventScroll: true});
    } else stopMovie();
  }
  for (const dialog of [viewer, cinema]) {
    dialog.querySelector(".close").addEventListener("click", () => dismiss(dialog));
    dialog.addEventListener("cancel", e => {
      e.preventDefault();
      dismiss(dialog);
    });
  }
  addEventListener("popstate", restore);
  addEventListener("pagehide", () => movie.pause());
  addEventListener("pageshow", markChapter);
  applyLanguage();
  // Refreshes and incoming links must never start audio without a gesture.
  if (history.state?.layer) history.replaceState(null, "");
  restore();
})();
