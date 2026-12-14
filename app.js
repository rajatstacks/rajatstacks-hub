/* global HUB_CONFIG, SEASONS, PATTERN_TIERS, EPISODES (loaded from ./config.js & ./data.js) */

const STORAGE_KEY = 'rajatstacks_tracker_v2';
const CFG = typeof HUB_CONFIG !== 'undefined' ? HUB_CONFIG : { PAGE_SIZE: 10, DM_QUICK_CHIPS_LIMIT: 5 };
const PAGE_SIZE = CFG.PAGE_SIZE || 10;

const seasonsStripEl = document.getElementById('seasons-strip');
const seasonDrawerEl = document.getElementById('season-drawer');
const nextUpPillEl = document.getElementById('next-up-pill');
const suggestTopicLinkEl = document.getElementById('suggest-topic-link');

const trackerBodyEl = document.getElementById('tracker-body');
const trackerGridEl = document.getElementById('tracker-grid');
const trackerPatternsCountEl = document.getElementById('tracker-patterns-count');
const trackerProblemsCountEl = document.getElementById('tracker-problems-count');
const trackerFillEl = document.getElementById('tracker-fill');
const toggleTrackerBtn = document.getElementById('toggle-tracker-btn');
const pickRandomBtn = document.getElementById('pick-random-btn');
const randomPickBoxEl = document.getElementById('random-pick-box');
const trackerFilterBtns = document.querySelectorAll('#tracker-filters .filter-chip');
const exportProgressBtn = document.getElementById('export-progress-btn');
const importProgressInput = document.getElementById('import-progress-input');
const resetProgressBtn = document.getElementById('reset-progress-btn');

const dmQuickChipsEl = document.getElementById('dm-quick-chips');
const toggleFinderBtn = document.getElementById('toggle-finder-btn');
const finderCaretEl = document.getElementById('finder-caret');
const patternFinderPanelEl = document.getElementById('pattern-finder-panel');
const feedEl = document.getElementById('episodes-feed');
const loadMoreWrapEl = document.getElementById('load-more-wrap');
const loadMoreBtnEl = document.getElementById('load-more-btn');
const emptyStateEl = document.getElementById('empty-state');
const searchInputEl = document.getElementById('search-input');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const filterTabs = document.querySelectorAll('#filter-tabs .tab');

const vaultSlotEl = document.getElementById('vault-slot');
const waitlistSlotEl = document.getElementById('waitlist-slot');
const sponsorsSlotEl = document.getElementById('sponsors-slot');

const modalEl = document.getElementById('modal');
const modalImgEl = document.getElementById('modal-img');
const modalDownloadEl = document.getElementById('modal-download');
const modalCloseBtn = document.getElementById('modal-close');
const modalBackdrop = document.querySelector('.modal-backdrop');

let activeCategory = 'all';
let activeSeries = 'all';
let searchQuery = '';
let visibleLimit = PAGE_SIZE;
let trackerFilter = 'all';
let activeSeasonId = null;
let searchDebounceId = null;
const expandedPatterns = new Set(['arrays-hashing']);

// --- PERSISTENCE (v2 tracks both patterns & individual problems; migrates v1 cleanly) ---
function loadState() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      return {
        patterns: new Set(parsed.patterns || []),
        problems: new Set(parsed.problems || []),
      };
    }
    const rawV1 = localStorage.getItem('rajatstacks_tracker_v1');
    if (rawV1) {
      return { patterns: new Set(JSON.parse(rawV1)), problems: new Set() };
    }
  } catch {
    // ignore storage errors
  }
  return { patterns: new Set(), problems: new Set() };
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        patterns: [...state.patterns],
        problems: [...state.problems],
      }),
    );
  } catch {
    // ignore
  }
}

const state = loadState();
const allPatterns = PATTERN_TIERS.flatMap((t) => t.patterns);
const totalPatterns = allPatterns.length;
const totalProblems = allPatterns.reduce((sum, p) => sum + p.problems.length, 0);

// --- 4-SERIES INTERACTIVE SEASON PILLS ---
function renderSeasons() {
  seasonsStripEl.innerHTML = '';
  for (const s of SEASONS) {
    const btn = document.createElement('button');
    const isOpen = activeSeasonId === s.id;
    btn.className = `season-pill ${isOpen || (!activeSeasonId && s.id === 's1') ? `active-${s.tone}` : ''}`;
    btn.textContent = s.pill;
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.addEventListener('click', () => {
      activeSeasonId = activeSeasonId === s.id ? null : s.id;
      renderSeasons();
      renderSeasonDrawer();
    });
    seasonsStripEl.appendChild(btn);
  }
}

function renderSeasonDrawer() {
  if (!activeSeasonId) {
    seasonDrawerEl.hidden = true;
    seasonDrawerEl.innerHTML = '';
    return;
  }
  const s = SEASONS.find((item) => item.id === activeSeasonId);
  if (!s) return;
  seasonDrawerEl.hidden = false;
  seasonDrawerEl.innerHTML = `
    <div class="season-drawer-head">
      <div>
        <span class="badge badge-${s.tone}">${s.status}</span>
        <h3>${s.title}</h3>
      </div>
      <button class="drawer-close" id="close-season-drawer">Close ✕</button>
    </div>
    <p class="muted">${s.summary}</p>
    <div class="season-topics">
      ${s.topics.map((t) => `<div class="season-topic-chip">${t}</div>`).join('')}
    </div>
  `;
  document.getElementById('close-season-drawer').addEventListener('click', () => {
    activeSeasonId = null;
    renderSeasons();
    renderSeasonDrawer();
  });
}

// --- 1-TAP DM KEYWORD QUICK CHIPS ---
function renderDmQuickChips() {
  if (!dmQuickChipsEl) return;
  const limit = CFG.DM_QUICK_CHIPS_LIMIT || 5;
  const seen = new Set();
  const chips = [];
  for (const ep of EPISODES) {
    if (!ep.dmKeyword || seen.has(ep.dmKeyword)) continue;
    seen.add(ep.dmKeyword);
    chips.push({ keyword: ep.dmKeyword, dayNum: ep.dayNum });
    if (chips.length >= limit) break;
  }

  dmQuickChipsEl.innerHTML = '';
  const lbl = document.createElement('span');
  lbl.className = 'dm-quick-label';
  lbl.textContent = 'Quick DM:';
  dmQuickChipsEl.appendChild(lbl);

  const normalizedQuery = searchQuery.trim().toUpperCase();
  for (const item of chips) {
    const btn = document.createElement('button');
    const isSelected = normalizedQuery === item.keyword.toUpperCase();
    btn.className = `dm-chip ${isSelected ? 'active' : ''}`;
    btn.type = 'button';
    btn.innerHTML = `<span class="dm-chip-day">D${item.dayNum}</span><span>${item.keyword}</span>`;
    btn.addEventListener('click', () => {
      if (isSelected) {
        searchQuery = '';
        searchInputEl.value = '';
      } else {
        searchQuery = item.keyword;
        searchInputEl.value = item.keyword;
        activeCategory = 'all';
        activeSeries = 'all';
        filterTabs.forEach((t) => t.classList.toggle('active', t.dataset.cat === 'all'));
      }
      visibleLimit = PAGE_SIZE;
      renderDmQuickChips();
      renderEpisodes();
    });
    dmQuickChipsEl.appendChild(btn);
  }
}

// --- JUMP TO EPISODE CLEANLY (RESETS FILTERS IF HIDDEN) ---
function jumpToEpisode(epId) {
  activeCategory = 'all';
  activeSeries = 'all';
  searchQuery = '';
  searchInputEl.value = '';
  filterTabs.forEach((t) => t.classList.toggle('active', t.dataset.cat === 'all'));

  const idx = EPISODES.findIndex((ep) => ep.id === epId);
  if (idx >= visibleLimit) {
    visibleLimit = idx + 1;
  }
  renderDmQuickChips();
  renderEpisodes(epId);
  const target = document.getElementById(epId);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// --- 5-SECOND INTERACTIVE PATTERN FINDER ---
const PATTERN_CLUES = [
  { clue: 'Seen before / Duplicates?', answer: 'HashSet (Day 01)', patternId: 'arrays-hashing', dayId: 'day-01' },
  { clue: 'Same characters rearranged?', answer: '26-Slot Freq Array (Day 02)', patternId: 'arrays-hashing', dayId: 'day-02' },
  { clue: 'Pair sum / Missing partner?', answer: 'HashMap Locker (Day 03)', patternId: 'arrays-hashing', dayId: 'day-03' },
  { clue: 'Sorted array / Palindrome?', answer: 'Two Pointers', patternId: 'two-pointers' },
  { clue: 'Contiguous subarray / window?', answer: 'Sliding Window', patternId: 'sliding-window' },
  { clue: 'Brackets / Next greater?', answer: 'Stack (LIFO)', patternId: 'stack' },
  { clue: 'Sorted search / Min-Max limit?', answer: 'Binary Search', patternId: 'binary-search' },
  { clue: 'Combinations / Overlapping steps?', answer: 'Backtracking / 1D DP', patternId: '1d-dp' },
];

function focusPatternInTracker(patternId) {
  trackerFilter = 'all';
  trackerFilterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
  expandedPatterns.add(patternId);
  setTrackerOpen(true);
  renderTracker();
  const target = trackerGridEl.querySelector(`[data-pattern-id="${patternId}"]`);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderPatternFinder() {
  if (!patternFinderPanelEl) return;
  patternFinderPanelEl.innerHTML = '';
  for (const item of PATTERN_CLUES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'finder-clue-btn';
    btn.innerHTML = `
      <span class="finder-clue-q">${item.clue}</span>
      <span class="finder-clue-a">→ ${item.answer}</span>
    `;
    btn.addEventListener('click', () => {
      if (item.dayId && EPISODES.some((ep) => ep.id === item.dayId)) {
        jumpToEpisode(item.dayId);
      } else {
        focusPatternInTracker(item.patternId);
      }
    });
    patternFinderPanelEl.appendChild(btn);
  }
}

if (toggleFinderBtn && patternFinderPanelEl) {
  toggleFinderBtn.addEventListener('click', () => {
    const open = patternFinderPanelEl.hidden;
    patternFinderPanelEl.hidden = !open;
    toggleFinderBtn.setAttribute('aria-expanded', String(open));
    if (finderCaretEl) finderCaretEl.textContent = open ? '▴' : '▾';
  });
}

// --- PICK 1 UNSOLVED PROBLEM ROULETTE ---
function pickRandomUnsolved() {
  if (!randomPickBoxEl) return;
  const candidates = [];
  for (const pat of allPatterns) {
    for (const prob of pat.problems) {
      if (!state.problems.has(prob.id)) {
        candidates.push({ pat, prob });
      }
    }
  }

  randomPickBoxEl.hidden = false;
  if (candidates.length === 0) {
    randomPickBoxEl.innerHTML = `
      <div class="random-pick-inner">
        <div>
          <span class="badge badge-emerald">ALL MASTERED</span>
          <p class="random-pick-title">All ${totalProblems} curated problems are solved! Keep revising with Export JSON backup.</p>
        </div>
        <button type="button" class="drawer-close" id="close-random-pick">✕</button>
      </div>
    `;
    document.getElementById('close-random-pick').addEventListener('click', () => {
      randomPickBoxEl.hidden = true;
    });
    return;
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  const { pat, prob } = chosen;
  const epId = prob.reelDay ? `day-${prob.reelDay.split(' ')[1]}` : null;

  randomPickBoxEl.innerHTML = `
    <div class="random-pick-inner">
      <div class="random-pick-meta">
        <div class="random-pick-tags">
          <span class="badge badge-cyan">${pat.name}</span>
          <span class="diff-tag diff-${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
          ${prob.reelDay ? `<span class="badge badge-gold">${prob.reelDay}</span>` : ''}
        </div>
        <div class="random-pick-title">${prob.title}</div>
        <div class="muted">${pat.hint}</div>
      </div>
      <div class="random-pick-actions">
        <a href="${prob.url}" target="_blank" rel="noopener noreferrer" class="btn btn-cyan btn-sm">Solve ↗</a>
        ${epId ? `<button type="button" class="btn btn-gold btn-sm" id="random-jump-reel">See Breakdown</button>` : ''}
        <button type="button" class="btn btn-emerald btn-sm" id="random-mark-done">✓ Mark Done</button>
        <button type="button" class="btn btn-ghost btn-sm" id="random-reroll">🎲 Another</button>
        <button type="button" class="drawer-close" id="close-random-pick" aria-label="Close">✕</button>
      </div>
    </div>
  `;

  document.getElementById('close-random-pick').addEventListener('click', () => {
    randomPickBoxEl.hidden = true;
  });
  document.getElementById('random-reroll').addEventListener('click', pickRandomUnsolved);
  document.getElementById('random-mark-done').addEventListener('click', () => {
    state.problems.add(prob.id);
    if (pat.problems.every((item) => state.problems.has(item.id))) {
      state.patterns.add(pat.id);
    }
    saveState();
    renderTracker();
    pickRandomUnsolved();
  });
  const jumpBtn = document.getElementById('random-jump-reel');
  if (jumpBtn && epId) {
    jumpBtn.addEventListener('click', () => jumpToEpisode(epId));
  }
}

if (pickRandomBtn) {
  pickRandomBtn.addEventListener('click', pickRandomUnsolved);
}

// --- INTERACTIVE 18-PATTERN + PROBLEM TRACKER ---
function isPatternMastered(pattern) {
  if (state.patterns.has(pattern.id)) return true;
  return pattern.problems.length > 0 && pattern.problems.every((prob) => state.problems.has(prob.id));
}

function updateProgressUI() {
  const masteredCount = allPatterns.filter(isPatternMastered).length;
  const solvedCount = state.problems.size;
  trackerPatternsCountEl.textContent = `${masteredCount} / ${totalPatterns}`;
  trackerProblemsCountEl.textContent = `${solvedCount} / ${totalProblems}`;

  const pct = totalProblems > 0
    ? Math.max(
        Math.round((solvedCount / totalProblems) * 100),
        Math.round((masteredCount / totalPatterns) * 100),
      )
    : 0;
  trackerFillEl.style.width = `${Math.min(100, pct)}%`;
}

function renderTracker() {
  trackerGridEl.innerHTML = '';

  for (const tier of PATTERN_TIERS) {
    const visiblePatterns = tier.patterns.filter((pat) => {
      const mastered = isPatternMastered(pat);
      if (trackerFilter === 'todo') return !mastered;
      if (trackerFilter === 'mastered') return mastered;
      return true;
    });
    if (visiblePatterns.length === 0) continue;

    const box = document.createElement('div');
    box.className = `tier-box ${tier.tone}`;

    const title = document.createElement('div');
    title.className = 'tier-title';
    title.textContent = tier.level;
    box.appendChild(title);

    for (const pat of visiblePatterns) {
      const mastered = isPatternMastered(pat);
      const solvedInPat = pat.problems.filter((pr) => state.problems.has(pr.id)).length;
      const isExpanded = expandedPatterns.has(pat.id);

      const acc = document.createElement('div');
      acc.className = `pattern-accordion ${mastered ? 'mastered' : ''}`;
      acc.dataset.patternId = pat.id;

      const row = document.createElement('div');
      row.className = 'pattern-row';

      const checkLabel = document.createElement('label');
      checkLabel.className = 'pattern-check-wrap';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = mastered;
      cb.addEventListener('change', () => {
        if (cb.checked) {
          state.patterns.add(pat.id);
          pat.problems.forEach((pr) => state.problems.add(pr.id));
        } else {
          state.patterns.delete(pat.id);
          pat.problems.forEach((pr) => state.problems.delete(pr.id));
        }
        saveState();
        renderTracker();
      });

      const nameSpan = document.createElement('span');
      nameSpan.className = 'pattern-name';
      nameSpan.textContent = pat.name;
      checkLabel.append(cb, nameSpan);

      const expandBtn = document.createElement('button');
      expandBtn.className = 'pattern-expand-btn';
      expandBtn.textContent = `${solvedInPat}/${pat.problems.length} ${isExpanded ? '▴' : '▾'}`;
      expandBtn.addEventListener('click', () => {
        if (expandedPatterns.has(pat.id)) expandedPatterns.delete(pat.id);
        else expandedPatterns.add(pat.id);
        renderTracker();
      });

      row.append(checkLabel, expandBtn);
      acc.appendChild(row);

      if (isExpanded) {
        const plist = document.createElement('div');
        plist.className = 'problem-list';

        if (pat.hint) {
          const hint = document.createElement('div');
          hint.className = 'pattern-hint';
          hint.textContent = pat.hint;
          plist.appendChild(hint);
        }

        for (const prob of pat.problems) {
          const isSolved = state.problems.has(prob.id);
          const prow = document.createElement('div');
          prow.className = `problem-row ${isSolved ? 'solved' : ''}`;

          const pleft = document.createElement('div');
          pleft.className = 'problem-left';

          const pcb = document.createElement('input');
          pcb.type = 'checkbox';
          pcb.checked = isSolved;
          pcb.setAttribute('aria-label', `Mark ${prob.title} solved`);
          pcb.addEventListener('change', () => {
            if (pcb.checked) {
              state.problems.add(prob.id);
              if (pat.problems.every((item) => state.problems.has(item.id))) {
                state.patterns.add(pat.id);
              }
            } else {
              state.problems.delete(prob.id);
              state.patterns.delete(pat.id);
            }
            saveState();
            renderTracker();
          });

          const plink = document.createElement('a');
          plink.className = 'problem-link';
          plink.href = prob.url;
          plink.target = '_blank';
          plink.rel = 'noopener noreferrer';
          plink.textContent = prob.title;
          pleft.append(pcb, plink);

          const ptags = document.createElement('div');
          ptags.className = 'problem-tags';
          if (prob.reelDay) {
            const epId = `day-${prob.reelDay.split(' ')[1]}`;
            const rtag = document.createElement('a');
            rtag.className = 'reel-tag';
            rtag.href = `#${epId}`;
            rtag.textContent = prob.reelDay;
            rtag.addEventListener('click', (e) => {
              e.preventDefault();
              jumpToEpisode(epId);
            });
            ptags.appendChild(rtag);
          }
          const dtag = document.createElement('span');
          dtag.className = `diff-tag diff-${prob.difficulty.toLowerCase()}`;
          dtag.textContent = prob.difficulty;
          ptags.appendChild(dtag);

          prow.append(pleft, ptags);
          plist.appendChild(prow);
        }

        acc.appendChild(plist);
      }

      box.appendChild(acc);
    }

    trackerGridEl.appendChild(box);
  }

  updateProgressUI();
}

function setTrackerOpen(open) {
  trackerBodyEl.hidden = !open;
  toggleTrackerBtn.textContent = open
    ? 'Hide Interactive 18-Pattern Checklist ▴'
    : 'Show Interactive 18-Pattern Checklist ▾';
}

toggleTrackerBtn.addEventListener('click', () => {
  setTrackerOpen(trackerBodyEl.hidden);
});

trackerFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    trackerFilter = btn.dataset.filter;
    trackerFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    renderTracker();
  });
});

exportProgressBtn.addEventListener('click', () => {
  const payload = {
    exportedAt: new Date().toISOString(),
    patterns: [...state.patterns],
    problems: [...state.problems],
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'rajatstacks-dsa-progress.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
});

importProgressInput.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    state.patterns = new Set(Array.isArray(parsed.patterns) ? parsed.patterns : []);
    state.problems = new Set(Array.isArray(parsed.problems) ? parsed.problems : []);
    saveState();
    renderTracker();
  } catch {
    alert('Invalid progress JSON file.');
  } finally {
    importProgressInput.value = '';
  }
});

resetProgressBtn.addEventListener('click', () => {
  if (!confirm('Reset all pattern and problem progress?')) return;
  state.patterns.clear();
  state.problems.clear();
  saveState();
  renderTracker();
});

// --- EPISODES FEED (WITH PAGINATION) ---
function renderEpisodes(highlightId = null) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = EPISODES.filter((ep) => {
    const seriesMatch = activeSeries === 'all' || (ep.series || 's1') === activeSeries;
    if (!seriesMatch) return false;
    const catMatch = activeCategory === 'all' || ep.categories.includes(activeCategory);
    if (!catMatch) return false;
    if (!q) return true;
    const haystack = [ep.dayLabel, ep.dayNum, ep.dmKeyword, ep.title, ep.summary, ep.patternQuestion]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  const isSearching = Boolean(q);
  const displayed = isSearching ? filtered : filtered.slice(0, visibleLimit);

  feedEl.innerHTML = '';
  emptyStateEl.hidden = filtered.length > 0;

  if (loadMoreWrapEl) {
    const remaining = filtered.length - displayed.length;
    loadMoreWrapEl.hidden = remaining <= 0;
    if (remaining > 0) {
      loadMoreBtnEl.textContent = `Show More Episodes (${remaining} remaining) ↓`;
    }
  }

  for (const ep of displayed) {
    const card = document.createElement('article');
    card.className = `episode-card ${highlightId === ep.id ? 'highlight-pulse' : ''}`;
    card.id = ep.id;

    const top = document.createElement('div');
    top.className = 'episode-top';

    const badges = document.createElement('div');
    badges.className = 'episode-badges';
    badges.innerHTML = `
      <span class="badge badge-${ep.badgeTone}">${ep.dayLabel}</span>
      <span class="dm-keyword">DM: ${ep.dmKeyword}</span>
    `;
    top.appendChild(badges);
    card.appendChild(top);

    const h3 = document.createElement('h3');
    h3.textContent = ep.title;
    card.appendChild(h3);

    const p = document.createElement('p');
    p.className = 'muted';
    p.textContent = ep.summary;
    card.appendChild(p);

    const comp = document.createElement('div');
    comp.className = 'complexity-line';
    comp.innerHTML = `
      <span class="bad-comp">${ep.badComplexity}</span>
      <span class="muted">→</span>
      <span class="good-comp">${ep.goodComplexity}</span>
    `;
    card.appendChild(comp);

    const quote = document.createElement('div');
    quote.className = 'pattern-quote';
    quote.textContent = ep.patternQuestion;
    card.appendChild(quote);

    if (ep.code) {
      const langs = Object.keys(ep.code);
      let activeLang = langs[0];

      const codeBox = document.createElement('div');
      codeBox.className = 'code-box';

      const codeHead = document.createElement('div');
      codeHead.className = 'code-header';

      const langTabs = document.createElement('div');
      langTabs.className = 'lang-tabs';

      const pre = document.createElement('pre');
      pre.className = 'code-pre';
      const codeEl = document.createElement('code');
      codeEl.textContent = ep.code[activeLang];
      pre.appendChild(codeEl);

      langs.forEach((lang) => {
        const btn = document.createElement('button');
        btn.className = `lang-btn ${lang === activeLang ? 'active' : ''}`;
        btn.textContent = lang;
        btn.addEventListener('click', () => {
          activeLang = lang;
          codeEl.textContent = ep.code[lang];
          langTabs.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b === btn));
        });
        langTabs.appendChild(btn);
      });

      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = 'Copy Code';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(ep.code[activeLang]);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => (copyBtn.textContent = 'Copy Code'), 1500);
        } catch {
          copyBtn.textContent = 'Select & Copy';
        }
      });

      codeHead.append(langTabs, copyBtn);
      codeBox.append(codeHead, pre);
      card.appendChild(codeBox);
    }

    if (ep.solveProblem || ep.practiceLinks?.length) {
      const pracStack = document.createElement('div');
      pracStack.className = 'practice-stack';

      if (ep.solveProblem) {
        const solveRow = document.createElement('div');
        solveRow.className = 'practice-list';
        const sLbl = document.createElement('span');
        sLbl.className = 'muted';
        sLbl.textContent = 'Solve Now on LeetCode:';
        const sLink = document.createElement('a');
        sLink.className = 'practice-chip solve-chip';
        sLink.textContent = `${ep.solveProblem.label} ↗`;
        sLink.href = ep.solveProblem.url;
        sLink.target = '_blank';
        sLink.rel = 'noopener noreferrer';
        solveRow.append(sLbl, sLink);
        pracStack.appendChild(solveRow);
      }

      if (ep.practiceLinks?.length) {
        const prac = document.createElement('div');
        prac.className = 'practice-list';
        const isInternalOnly = ep.practiceLinks.every((item) => !item.url.startsWith('http'));
        const lbl = document.createElement('span');
        lbl.className = 'muted';
        lbl.textContent = isInternalOnly ? 'Quick Jump:' : 'Try Next on LeetCode:';
        prac.appendChild(lbl);

        ep.practiceLinks.forEach((item) => {
          const a = document.createElement('a');
          a.className = 'practice-chip';
          const isExternal = item.url.startsWith('http');
          a.textContent = isExternal ? `${item.label} ↗` : item.label;
          a.href = item.url;
          if (isExternal) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          } else {
            a.addEventListener('click', () => setTrackerOpen(true));
          }
          prac.appendChild(a);
        });
        pracStack.appendChild(prac);
      }

      card.appendChild(pracStack);
    }

    const actions = document.createElement('div');
    actions.className = 'episode-actions';

    if (ep.cheatSheetImg) {
      const csBtn = document.createElement('button');
      csBtn.className = 'btn btn-gold';
      csBtn.textContent = 'View Cheat Sheet';
      csBtn.addEventListener('click', () => openModal(ep.cheatSheetImg, `${ep.id}-cheat-sheet.png`));
      actions.appendChild(csBtn);
    }

    if (ep.githubUrl) {
      const ghLink = document.createElement('a');
      ghLink.className = 'btn btn-emerald';
      ghLink.href = ep.githubUrl;
      ghLink.target = '_blank';
      ghLink.rel = 'noopener noreferrer';
      ghLink.textContent = 'Open GitHub Notes →';
      actions.appendChild(ghLink);
    }

    if (ep.reelUrl) {
      const reelLink = document.createElement('a');
      reelLink.className = 'btn btn-cyan';
      reelLink.href = ep.reelUrl;
      reelLink.target = '_blank';
      reelLink.rel = 'noopener noreferrer';
      reelLink.textContent = 'Watch Reel ↗';
      actions.appendChild(reelLink);
    }

    card.appendChild(actions);
    feedEl.appendChild(card);
  }
}

// --- FEATURE-FLAGGED SLOTS & ANALYTICS (PHASE 2 READY, OFF BY DEFAULT) ---
function renderFeatureFlags() {
  if (CFG.ENABLE_VAULT_OFFER && CFG.VAULT_OFFER?.url && vaultSlotEl) {
    vaultSlotEl.hidden = false;
    vaultSlotEl.innerHTML = `
      <div class="flag-card flag-vault">
        <div>
          <span class="badge badge-gold">${CFG.VAULT_OFFER.badge}</span>
          <h3>${CFG.VAULT_OFFER.title}</h3>
          <p class="muted">${CFG.VAULT_OFFER.subtitle}</p>
        </div>
        <a href="${CFG.VAULT_OFFER.url}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">${CFG.VAULT_OFFER.ctaText}</a>
      </div>
    `;
  }

  if (CFG.ENABLE_WAITLIST && CFG.WAITLIST?.url && waitlistSlotEl) {
    waitlistSlotEl.hidden = false;
    waitlistSlotEl.innerHTML = `
      <div class="flag-card flag-waitlist">
        <div>
          <span class="badge badge-cyan">${CFG.WAITLIST.badge}</span>
          <h3>${CFG.WAITLIST.title}</h3>
          <p class="muted">${CFG.WAITLIST.subtitle}</p>
        </div>
        <a href="${CFG.WAITLIST.url}" target="_blank" rel="noopener noreferrer" class="btn btn-cyan">${CFG.WAITLIST.ctaText}</a>
      </div>
    `;
  }

  if (CFG.ENABLE_SPONSORS && CFG.SPONSORS?.url && sponsorsSlotEl) {
    sponsorsSlotEl.hidden = false;
    sponsorsSlotEl.innerHTML = `
      <span>${CFG.SPONSORS.label}</span>
      <a href="${CFG.SPONSORS.url}" target="_blank" rel="noopener noreferrer" class="link-mono">${CFG.SPONSORS.ctaText}</a>
    `;
  }

  if (CFG.NEXT_UP_LABEL && nextUpPillEl) {
    nextUpPillEl.textContent = CFG.NEXT_UP_LABEL;
    nextUpPillEl.hidden = false;
  }

  if (CFG.SUGGEST_TOPIC_URL && suggestTopicLinkEl) {
    suggestTopicLinkEl.href = CFG.SUGGEST_TOPIC_URL;
  }

  if (CFG.CLOUDFLARE_ANALYTICS_TOKEN) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.dataset.cfBeacon = JSON.stringify({ token: CFG.CLOUDFLARE_ANALYTICS_TOKEN });
    document.head.appendChild(s);
  }
}

// --- MODAL ---
function openModal(imgSrc, filename) {
  modalImgEl.src = imgSrc;
  modalDownloadEl.href = imgSrc;
  modalDownloadEl.download = filename;
  modalEl.hidden = false;
}

function closeModal() {
  modalEl.hidden = true;
}

modalCloseBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalEl.hidden) closeModal();
});

// --- FILTER / SEARCH / DEEP LINKING (?q=HASHSET, ?day=01, ?series=s1, #tracker) ---
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeCategory = tab.dataset.cat;
    visibleLimit = PAGE_SIZE;
    filterTabs.forEach((t) => t.classList.toggle('active', t === tab));
    renderEpisodes();
  });
});

searchInputEl.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  clearTimeout(searchDebounceId);
  searchDebounceId = setTimeout(() => {
    visibleLimit = PAGE_SIZE;
    renderDmQuickChips();
    renderEpisodes();
  }, 120);
});

if (loadMoreBtnEl) {
  loadMoreBtnEl.addEventListener('click', () => {
    visibleLimit += PAGE_SIZE;
    renderEpisodes();
  });
}

resetFiltersBtn.addEventListener('click', () => {
  activeCategory = 'all';
  activeSeries = 'all';
  searchQuery = '';
  searchInputEl.value = '';
  visibleLimit = PAGE_SIZE;
  filterTabs.forEach((t) => t.classList.toggle('active', t.dataset.cat === 'all'));
  renderDmQuickChips();
  renderEpisodes();
});

const params = new URLSearchParams(window.location.search);
const initialQ = params.get('q');
const initialDay = params.get('day');
const initialSeries = params.get('series');
let highlightId = null;

if (initialSeries) {
  activeSeries = initialSeries.toLowerCase();
}
if (initialQ) {
  searchQuery = initialQ;
  searchInputEl.value = initialQ;
}
if (initialDay) {
  const norm = initialDay.startsWith('day-') ? initialDay : `day-${initialDay.padStart(2, '0')}`;
  highlightId = norm;
  const idx = EPISODES.findIndex((ep) => ep.id === norm);
  if (idx >= visibleLimit) visibleLimit = idx + 1;
}

renderSeasons();
renderSeasonDrawer();
renderDmQuickChips();
renderPatternFinder();
renderTracker();
renderEpisodes(highlightId);
renderFeatureFlags();

if (window.location.hash === '#tracker' || window.location.hash === '#roadmap-tracker') {
  setTrackerOpen(true);
}
if (highlightId) {
  const target = document.getElementById(highlightId);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
