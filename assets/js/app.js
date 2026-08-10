const FEATURED_NAMES = ['이마트 용산점', '롯데마트 제타플렉스 서울역점'];
const FAVORITES_KEY = 'mart-holiday-favorites-v1';
const RECENTS_KEY = 'mart-holiday-recents-v1';
const MAX_FAVORITES = 3;
const MAX_VISIBLE_RECENTS = 2;
const DATA_YEAR = 2026;
const DATA_MONTH_INDEX = 7;
const DEPTH_TEXT_LAYERS = 26;
const DEPTH_TEXT_STEP = 1.15;
const FLYERS = {
  emart: {
    title: '이마트 최신 전단',
    description: '이마트 공식 전단광고 이미지',
    imageUrl: 'https://stimg.emart.com/upload/news_leaflet/20260728_1359026_154.jpg',
    pageUrl: 'https://store.emart.com/news/leaflet.do?division=2'
  },
  lotte: {
    title: '롯데마트 최신 행사',
    description: '롯데마트 공식 제타 최신 행사 이미지',
    imageUrl: 'https://images.ctfassets.net/8ope8jx7a7m3/2cduwX4Tytp8vzYql4jlI7/98779442ca7473553321b1ed66e493d4/TS_1plus1_1_260803_TL.jpg',
    pageUrl: 'https://lottemartzetta.com/'
  }
};

const storeList = document.querySelector('#store-list');
const homeView = document.querySelector('#home-view');
const detailView = document.querySelector('#detail-view');
const summary = document.querySelector('#store-summary');
const flyerPanel = document.querySelector('#flyer-panel');
const calendar = document.querySelector('#calendar');
const searchInput = document.querySelector('#store-search');
const searchResults = document.querySelector('#search-results');
const searchCount = document.querySelector('#search-count');
const recentList = document.querySelector('#recent-list');
const favoriteList = document.querySelector('#favorite-list');
const favoriteCount = document.querySelector('#favorite-count');
const favoriteStatus = document.querySelector('#favorite-status');
const currentDateText = document.querySelector('[data-current-date]');
const depthTextStage = document.querySelector('[data-depth-stage]');
const homeMessage = document.querySelector('#home-message');

let favoriteIds = readStoredIds(FAVORITES_KEY).slice(0, MAX_FAVORITES);
let recentIds = readStoredIds(RECENTS_KEY);
let currentStore = null;
let lastTrigger = null;
let currentDateTimer = 0;

function formatCurrentDate(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('. ');
}

function isStoreHolidayToday(store, date = new Date()) {
  const isDataMonth = date.getFullYear() === DATA_YEAR && date.getMonth() === DATA_MONTH_INDEX;
  return isDataMonth && store.holidays.length > 0 && store.holidays.includes(date.getDate());
}

function renderHomeMessage() {
  if (!homeMessage) return;

  const today = new Date();
  const isDataMonth = today.getFullYear() === DATA_YEAR && today.getMonth() === DATA_MONTH_INDEX;
  const favoriteStores = favoriteIds.map(getStore).filter(Boolean);
  const holidayStores = favoriteStores.filter(store => isStoreHolidayToday(store, today));

  if (holidayStores.length) {
    const names = holidayStores.map(store => escapeHtml(store.name)).join(' · ');
    homeMessage.className = 'intro is-holiday';
    homeMessage.innerHTML = `<strong>오늘 휴무일</strong><span>${names} 오늘 쉬어요.</span>`;
    return;
  }

  homeMessage.className = 'intro is-recommendation';
  if (favoriteStores.length && isDataMonth && favoriteStores.every(store => store.holidays.length)) {
    homeMessage.innerHTML = '<strong>오늘 장보기 좋은 날이에요</strong><span>즐겨찾는 지점은 오늘 영업일이에요.</span>';
    return;
  }

  if (favoriteStores.length) {
    homeMessage.innerHTML = '<strong>오늘 장보기 계획을 확인해 보세요</strong><span>즐겨찾는 지점 카드를 누르면 영업 정보를 볼 수 있어요.</span>';
    return;
  }

  homeMessage.innerHTML = '<strong>자주 가는 지점을 즐겨찾기 해보세요</strong><span>휴무일을 더 빠르게 확인할 수 있어요.</span>';
}

function renderCurrentDate() {
  if (!currentDateText || !depthTextStage) return;

  const now = new Date();
  const displayDate = formatCurrentDate(now);
  const accessibleDate = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  }).format(now);

  const depthLayers = Array.from({ length: DEPTH_TEXT_LAYERS }, (_, layerIndex) => {
    const index = DEPTH_TEXT_LAYERS - layerIndex;
    const progress = index / DEPTH_TEXT_LAYERS;
    const faceMix = Math.round((1 - progress * progress) * 58 + 6);
    return `<span class="depth-text__layer" style="--depth-layer-z:${-index * DEPTH_TEXT_STEP}px;--depth-face-mix:${faceMix}%">${displayDate}</span>`;
  }).join('');

  depthTextStage.innerHTML = `${depthLayers}<span class="depth-text__face">${displayDate}</span>`;
  currentDateText.setAttribute('aria-label', accessibleDate);
  renderHomeMessage();

  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  window.clearTimeout(currentDateTimer);
  currentDateTimer = window.setTimeout(() => {
    renderCurrentDate();
    renderFeaturedCards();
  }, nextMidnight.getTime() - now.getTime() + 1000);
}

function initDepthTextMotion() {
  if (!currentDateText || !depthTextStage) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const tilt = 7.5;
  const smoothing = 0.14;
  const base = { x: -2.4, y: 3.15 };
  const current = { ...base };
  const target = { ...base };
  let pointerActive = false;
  let startTime = performance.now();

  const applyTransform = () => {
    depthTextStage.style.transform = `rotateX(${current.x.toFixed(3)}deg) rotateY(${current.y.toFixed(3)}deg)`;
  };

  if (reducedMotion) {
    applyTransform();
    return;
  }

  if (finePointer) {
    currentDateText.addEventListener('pointermove', event => {
      const rect = currentDateText.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      pointerActive = true;
      const x = Math.min(Math.max((event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.8), -1), 1);
      const y = Math.min(Math.max((event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.8), -1), 1);
      target.x = base.x - y * tilt;
      target.y = base.y + x * tilt;
    });

    currentDateText.addEventListener('pointerleave', () => {
      pointerActive = false;
      target.x = base.x;
      target.y = base.y;
    });
  }

  const tick = now => {
    if (!pointerActive) {
      const orbit = ((now - startTime) / 1000) * 0.35 * Math.PI * 2;
      const orbitAmount = finePointer ? 0.18 : 0.55;
      target.x = base.x + Math.sin(orbit) * tilt * orbitAmount;
      target.y = base.y + Math.cos(orbit * 0.85) * tilt * orbitAmount;
    }

    current.x += (target.x - current.x) * smoothing;
    current.y += (target.y - current.y) * smoothing;
    applyTransform();
    window.requestAnimationFrame(tick);
  };

  applyTransform();
  window.requestAnimationFrame(tick);
}

function readStoredIds(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value.filter(id => storeData.some(store => store.id === id)) : [];
  } catch (error) {
    return [];
  }
}

function saveIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch (error) {
    // 파일로 직접 열었을 때 저장소를 사용할 수 없는 브라우저에서는 현재 화면 동안만 유지합니다.
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
}

function getStore(id) {
  return storeData.find(store => store.id === id);
}

function getWeekday(day) {
  return ['일', '월', '화', '수', '목', '금', '토'][new Date(DATA_YEAR, DATA_MONTH_INDEX, day).getDay()];
}

function formatHoliday(day) {
  return day ? `8월 ${day}일 (${getWeekday(day)})` : '휴무일 정보 없음';
}

function holidayNumbers(store) {
  return store.holidays.length ? store.holidays.join(' · ') : '정보 없음';
}

function featuredStores() {
  return ['emart', 'lotte'].map((brand, index) => {
    const latestFavoriteId = [...favoriteIds].reverse().find(id => getStore(id)?.brand === brand);
    return getStore(latestFavoriteId) || storeData.find(store => store.name === FEATURED_NAMES[index]);
  }).filter(Boolean);
}

function renderFeaturedCards() {
  storeList.innerHTML = featuredStores().map(store => {
    const brandName = store.brand === 'emart' ? '이마트' : '롯데마트';
    const branchName = store.name.replace(new RegExp(`^${brandName}\\s*`), '');

    return `
      <button class="store-card" type="button" data-brand="${store.brand}" data-open-store="${store.id}" aria-label="${escapeHtml(store.name)} 오늘 영업 여부, 다음 휴무일과 전단 보기">
        <span class="card-topline">
          <span class="brand-mark ${store.brand}">${store.brand === 'emart' ? 'emart' : 'LOTTE MART'}</span>
          <span class="arrow" aria-hidden="true">↗</span>
        </span>
        <span class="store-copy">
          ${isStoreHolidayToday(store) ? '<small class="store-label is-holiday">휴무일</small>' : ''}
          <strong class="store-name"><span class="store-name-brand">${brandName}</span> <span class="store-name-branch">${escapeHtml(branchName)}</span></strong>
          <small class="store-location">${escapeHtml(store.location)}</small>
        </span>
        <span class="holiday-block">
          <span class="holiday-label">8월 휴무일</span>
          <strong>${holidayNumbers(store)}</strong>
          <small>공식 홈페이지 기준</small>
        </span>
      </button>`;
  }).join('');
}

function renderBranchRows(stores, emptyMessage) {
  if (!stores.length) return `<p class="empty-state">${emptyMessage}</p>`;
  return stores.map(store => {
    const isFavorite = favoriteIds.includes(store.id);
    return `
      <div class="branch-item">
        <button class="branch-main" type="button" data-open-store="${store.id}" aria-label="${escapeHtml(store.name)} 휴무일 보기">
          <span class="mini-brand ${store.brand}">${store.brand === 'emart' ? 'E' : 'L'}</span>
          <span class="branch-copy">
            <strong>${escapeHtml(store.name)}</strong>
            <small>${escapeHtml(store.location)} · 8월 ${holidayNumbers(store)}</small>
          </span>
          <span class="branch-arrow" aria-hidden="true">→</span>
        </button>
        <button class="favorite-button ${isFavorite ? 'is-saved' : ''}" type="button" data-favorite-store="${store.id}" aria-pressed="${isFavorite}" aria-label="${escapeHtml(store.name)} 즐겨찾기 ${isFavorite ? '해제' : '추가'}">${isFavorite ? '★' : '☆'}</button>
      </div>`;
  }).join('');
}

function renderSearchResults() {
  const query = searchInput.value.trim().toLocaleLowerCase('ko-KR');
  if (!query) {
    searchCount.textContent = '';
    searchResults.innerHTML = '<p class="empty-state">지점명이나 지역을 검색해 주세요.</p>';
    return;
  }

  const matches = storeData.filter(store => `${store.name} ${store.location}`.toLocaleLowerCase('ko-KR').includes(query));
  searchCount.textContent = `${matches.length}곳`;
  searchResults.innerHTML = renderBranchRows(matches, '검색 결과가 없습니다.');
}

function renderSavedLists() {
  const recents = recentIds.slice(0, MAX_VISIBLE_RECENTS).map(getStore).filter(Boolean);
  const favorites = favoriteIds.map(getStore).filter(Boolean);
  recentList.innerHTML = renderBranchRows(recents, '아직 열어본 지점이 없습니다.');
  favoriteList.innerHTML = renderBranchRows(favorites, '즐겨찾기한 지점이 없습니다.');
  favoriteCount.textContent = `${favorites.length} / ${MAX_FAVORITES}`;
}

function updateRecent(storeId) {
  recentIds = [storeId, ...recentIds.filter(id => id !== storeId)];
  saveIds(RECENTS_KEY, recentIds);
}

function toggleFavorite(storeId) {
  const store = getStore(storeId);
  if (!store) return;

  if (favoriteIds.includes(storeId)) {
    favoriteIds = favoriteIds.filter(id => id !== storeId);
    favoriteStatus.textContent = `${store.name} 즐겨찾기를 해제했습니다.`;
  } else if (favoriteIds.length >= MAX_FAVORITES) {
    favoriteStatus.textContent = '즐겨찾기는 최대 3곳까지 저장할 수 있습니다.';
    return;
  } else {
    favoriteIds = [...favoriteIds, storeId];
    favoriteStatus.textContent = `${store.name}을 즐겨찾기에 저장했습니다.`;
  }

  saveIds(FAVORITES_KEY, favoriteIds);
  renderFeaturedCards();
  renderSavedLists();
  renderSearchResults();
  renderHomeMessage();
  if (currentStore) renderDetailSummary(currentStore);
}

function renderCalendar(store) {
  const daysInMonth = 31;
  const firstDay = new Date(DATA_YEAR, DATA_MONTH_INDEX, 1).getDay();
  const cells = Array(firstDay).fill('<span class="day empty">0</span>');
  for (let day = 1; day <= daysInMonth; day++) {
    const isHoliday = store.holidays.includes(day);
    const classes = ['day'];
    if ((firstDay + day - 1) % 7 === 0) classes.push('sunday');
    if (isHoliday) classes.push('holiday');
    cells.push(`<span class="${classes.join(' ')}" ${isHoliday ? `aria-label="8월 ${day}일 휴무"` : ''}>${day}</span>`);
  }
  calendar.innerHTML = cells.join('');
}

function getBusinessStatus(store) {
  const today = new Date();
  const isDataMonth = today.getFullYear() === DATA_YEAR && today.getMonth() === DATA_MONTH_INDEX;

  if (!isDataMonth) {
    return {
      className: 'is-unknown',
      dayLabel: '2026년 8월 자료',
      label: '확인 필요',
      note: '현재 날짜의 공식 휴무일 자료가 없습니다.'
    };
  }

  if (!store.holidays.length) {
    return {
      className: 'is-unknown',
      dayLabel: `오늘 8월 ${today.getDate()}일`,
      label: '확인 필요',
      note: '이 지점의 공식 휴무일 정보가 없습니다.'
    };
  }

  const day = today.getDate();
  const isHoliday = store.holidays.includes(day);
  return {
    className: isHoliday ? 'is-closed' : 'is-open',
    dayLabel: `오늘 8월 ${day}일`,
    label: isHoliday ? '휴무일' : '영업일',
    note: '2026년 8월 공식 휴무일 자료 기준'
  };
}

function getNextHoliday(store) {
  const today = new Date();
  const isDataMonth = today.getFullYear() === DATA_YEAR && today.getMonth() === DATA_MONTH_INDEX;
  const nextDay = isDataMonth
    ? store.holidays.find(day => day > today.getDate())
    : store.holidays[0];

  return nextDay || null;
}

function renderFlyer(store) {
  const flyer = FLYERS[store.brand];
  flyerPanel.innerHTML = `
    <div class="flyer-heading">
      <div>
        <p class="flyer-kicker">공식 홈페이지에서 확인</p>
        <h2 id="flyer-title">${flyer.title}</h2>
      </div>
      <span>2026. 08</span>
    </div>
    <a class="flyer-image-link" href="${flyer.pageUrl}" target="_blank" rel="noopener" aria-label="${flyer.title} 공식 페이지에서 크게 보기">
      <img id="flyer-image" src="${flyer.imageUrl}" alt="${flyer.description}" referrerpolicy="no-referrer">
      <span class="flyer-fallback">이미지를 불러오지 못했습니다. 공식 페이지에서 확인해 주세요.</span>
    </a>
    <p class="flyer-caption">${store.brand === 'emart'
      ? '이마트 공식 전단광고의 최신 이미지입니다.'
      : '롯데마트 공식 사이트에서 별도 전단 PDF가 확인되지 않아 공식 제타의 최신 행사 이미지를 표시합니다.'}</p>
    <a class="flyer-link" href="${flyer.pageUrl}" target="_blank" rel="noopener">공식 ${store.brand === 'emart' ? '전단' : '행사'} 전체 보기 ↗</a>`;

  const flyerImage = document.querySelector('#flyer-image');
  flyerImage.addEventListener('error', () => {
    flyerImage.closest('.flyer-image-link').classList.add('is-unavailable');
  }, { once: true });
}

function renderDetailSummary(store) {
  const isFavorite = favoriteIds.includes(store.id);
  const status = getBusinessStatus(store);
  const nextHoliday = getNextHoliday(store);
  summary.innerHTML = `
    <div class="detail-brand-row">
      <p class="detail-brand ${store.brand}">${store.brand === 'emart' ? 'emart' : 'LOTTE MART'}</p>
      <button class="detail-favorite ${isFavorite ? 'is-saved' : ''}" type="button" data-favorite-store="${store.id}" aria-pressed="${isFavorite}">${isFavorite ? '★ 저장됨' : '☆ 즐겨찾기'}</button>
    </div>
    <h1 id="detail-title">${escapeHtml(store.name)}</h1>
    <p>${escapeHtml(store.location)}</p>
    <div class="business-status ${status.className}">
      <span>${status.dayLabel}</span>
      <strong>${status.label}</strong>
      <small>${status.note}</small>
    </div>
    <div class="next-holiday">
      <span class="calendar-icon">${nextHoliday ? String(nextHoliday).padStart(2, '0') : '–'}</span>
      <div>다음 휴무일<strong>${nextHoliday ? formatHoliday(nextHoliday) : '8월 남은 휴무일 없음'}</strong></div>
    </div>
    <a class="official-link" href="${store.sourceUrl}" target="_blank" rel="noopener">공식 홈페이지에서 다시 확인 ↗</a>`;
}

function showDetail(store, trigger) {
  currentStore = store;
  lastTrigger = trigger || null;
  updateRecent(store.id);
  renderSavedLists();
  renderDetailSummary(store);
  renderFlyer(store);
  renderCalendar(store);
  homeView.classList.remove('is-active');
  detailView.classList.add('is-active');
  document.querySelector('#back-button').focus();
}

document.addEventListener('click', event => {
  const favoriteButton = event.target.closest('[data-favorite-store]');
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favoriteStore);
    return;
  }

  const openButton = event.target.closest('[data-open-store]');
  if (openButton) {
    const store = getStore(openButton.dataset.openStore);
    if (store) showDetail(store, openButton);
  }
});

searchInput.addEventListener('input', renderSearchResults);

document.querySelector('#back-button').addEventListener('click', () => {
  detailView.classList.remove('is-active');
  homeView.classList.add('is-active');
  currentStore = null;
  if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  else searchInput.focus();
});

renderCurrentDate();
initDepthTextMotion();
renderFeaturedCards();
renderSavedLists();
