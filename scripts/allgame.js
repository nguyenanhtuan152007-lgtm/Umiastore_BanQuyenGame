/* === LOGIC RIÊNG CHO PHẦN TẤT CẢ GAME (allgame.js) === */
// Lưu ý: File này dùng allGamesData được định nghĩa trong script.js
// KHÔNG định nghĩa lại gamesData ở đây để tránh xung đột

let currentGenre = 'all';
let currentSort  = 'default';
let currentSearch = '';

// Phân trang danh sách game
let visibleCount = 10;
let currentFilteredData = [];

// === 1. RENDER GAME NỔI BẬT (1 game lớn Hero + 4 game phụ bên dưới) ===
function renderHotGames() {
  const heroContainer = document.getElementById('featured-hero-container');
  const subGrid = document.getElementById('featured-sub-grid');
  
  if (!heroContainer || !subGrid) return;

  const sourceData = (typeof allGamesData !== 'undefined') ? allGamesData : [];
  if (!sourceData.length) return;

  // Tìm game Hogwarts Legacy cố định cho Banner lớn (luôn giữ game này làm banner nổi bật)
  let featuredGame = sourceData.find(g => g.name.toLowerCase() === 'hogwarts legacy' || g.id === 5 || g.id === 105);
  // Nếu không tìm thấy (đề phòng dữ liệu lỗi), lấy game đầu tiên làm dự phòng
  if (!featuredGame) featuredGame = sourceData[0];

  // Lọc bỏ game nổi bật ra khỏi danh sách ngẫu nhiên bên dưới để không bị trùng lặp
  const remaining = sourceData.filter(g => g.id !== featuredGame.id);
  const shuffledSub = [...remaining].sort(() => 0.5 - Math.random());
  const subGames = shuffledSub.slice(0, 4);

  if (featuredGame) {
    // Game 1: Banner lớn chiếm toàn bộ chiều ngang
    const g = featuredGame;
    const isFree = (g.price === 0 && g.sale === 0);
    const hasDiscount = g.disc > 0;
    
    const priceHtml = isFree
      ? `<span class="new">Miễn phí</span>`
      : hasDiscount
        ? `<span class="old">${g.price.toLocaleString('vi-VN')}đ</span>
           <span class="new">${g.sale.toLocaleString('vi-VN')}đ</span>
           <span class="discount">-${g.disc}%</span>`
        : `<span class="new">${g.price.toLocaleString('vi-VN')}đ</span>`;

    heroContainer.innerHTML = `
      <div class="featured-hero-card">
        <div class="featured-hero-bg">
          <img src="${g.img}" alt="${g.name}" loading="lazy" />
        </div>
        <div class="featured-hero-overlay"></div>
        <div class="featured-hero-body">
          <div class="featured-hero-tag-wrap">
            <span class="featured-hero-badge"><i class="fas fa-fire"></i> Nổi bật hôm nay</span>
            <span class="featured-hero-genre">${g.genre}</span>
          </div>
          <h3 class="featured-hero-title">${g.name}</h3>
          <div class="featured-hero-price">
            ${priceHtml}
          </div>
          <div class="featured-hero-actions">
            <button class="btn-buy-hero ripple" onclick="addToCartGlobal('${g.id}', '${g.name.replace(/'/g, "\\'")}', ${hasDiscount ? g.sale : g.price}, '${g.img}')">
              <i class="fas fa-shopping-cart"></i> Mua ngay
            </button>
            <button class="btn-detail-hero" onclick="openGameDetail(${g.id})">
              <i class="fas fa-info-circle"></i> Chi tiết
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // 4 game phụ bên dưới
  if (subGames.length > 0) {
    subGrid.innerHTML = subGames.map(g => {
      const isFree      = (g.price === 0 && g.sale === 0);
      const hasDiscount = g.disc > 0;
      const discPercent = hasDiscount ? g.disc : 0;

      return `
        <div class="game-card visible" style="opacity:1;transform:none;">
          <div class="game-img-wrap">
            <img src="${g.img}" alt="${g.name}" loading="lazy" />
            <span class="game-badge">HOT</span>
          </div>
          <div class="game-info">
            <div class="game-genre">${g.genre}</div>
            <div class="game-name">${g.name}</div>
            <div class="game-price">
              ${hasDiscount ? `<span class="price-original">${g.price.toLocaleString('vi-VN')}đ</span>` : ''}
              <span class="price-sale">${isFree ? 'Miễn phí' : (hasDiscount ? g.sale.toLocaleString('vi-VN') + 'đ' : g.price.toLocaleString('vi-VN') + 'đ')}</span>
              ${hasDiscount ? `<span class="discount-badge">-${discPercent}%</span>` : ''}
            </div>
            <div class="game-actions">
              <button class="btn-sm btn-detail" onclick="openGameDetail(${g.id})"><i class="fas fa-info-circle"></i> Chi tiết</button>
              <button class="btn-sm btn-buy ripple" onclick="addToCartGlobal('${g.id}', '${g.name.replace(/'/g, "\\'")}', ${hasDiscount ? g.sale : g.price}, '${g.img}')">
                <i class="fas fa-cart-plus"></i> Mua
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

// === 2. RENDER TẤT CẢ GAME (Có phân trang bằng nút Xem thêm) ===
function renderAllGamesPage(data, isAppend = false) {
  const grid     = document.getElementById('ag-grid');
  const countNum = document.getElementById('ag-count-num');
  const emptyMsg = document.getElementById('ag-empty');
  const loadMoreBtn = document.getElementById('ag-load-more');

  if (!grid) return;

  if (data.length === 0) {
    grid.innerHTML = '';
    if (emptyMsg) emptyMsg.style.display = 'block';
    if (countNum) countNum.innerText = '0';
    if (loadMoreBtn) loadMoreBtn.style.display = 'none';
    return;
  }

  if (emptyMsg) emptyMsg.style.display = 'none';
  if (countNum) countNum.innerText = data.length;

  let slicedData = [];
  let startIndex = 0;

  if (isAppend) {
    // Chỉ lấy phần game mới thêm vào
    startIndex = grid.children.length; // Số lượng game đang hiển thị trong DOM
    slicedData = data.slice(startIndex, visibleCount);
  } else {
    // Load lại từ đầu (khi lọc hoặc tải trang đầu)
    grid.innerHTML = '';
    slicedData = data.slice(0, visibleCount);
  }

  const newHtml = slicedData.map(g => {
    const isFree    = (g.price === 0 && g.sale === 0);
    const badgeCls  = (g.badge || 'hot').toLowerCase();
    const priceHtml = isFree
      ? `<span class="ag-price-sale free-label">Miễn phí</span>`
      : g.disc > 0
        ? `<span class="ag-price-old">${g.price.toLocaleString('vi-VN')}đ</span>
           <span class="ag-price-sale">${g.sale.toLocaleString('vi-VN')}đ</span>`
        : `<span class="ag-price-sale">${g.price.toLocaleString('vi-VN')}đ</span>`;

    return `
      <div class="ag-card">
        <div class="ag-card-img">
          <img src="${g.img}" alt="${g.name}" loading="lazy" />
          <span class="ag-badge ${badgeCls}">${g.badge || 'HOT'}</span>
          ${g.disc > 0 ? `<span class="ag-disc-badge">-${g.disc}%</span>` : ''}
          <div class="ag-card-overlay"></div>
        </div>
        <div class="ag-card-body" style="position:relative;">
          <div class="ag-card-genre">${g.genre}</div>
          <div class="ag-card-name">${g.name}</div>
          <div class="ag-price-row">${priceHtml}</div>
          <div class="ag-actions">
            <button class="ag-btn-detail" onclick="openGameDetail(${g.id})"><i class="fas fa-info-circle"></i> Chi tiết</button>
            <button class="ag-btn-buy ripple" onclick="addToCartGlobal('${g.id}', '${g.name.replace(/'/g, "\\'")}', ${g.disc > 0 ? g.sale : g.price}, '${g.img}')">
              <i class="fas fa-cart-plus"></i> Mua
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (isAppend) {
    grid.insertAdjacentHTML('beforeend', newHtml);
  } else {
    grid.innerHTML = newHtml;
  }

  // Kích hoạt hiệu ứng xuất hiện mượt mà chỉ dành cho những card mới được thêm vào
  const allCards = grid.querySelectorAll('.ag-card');
  const targetCards = isAppend ? Array.from(allCards).slice(startIndex) : Array.from(allCards);

  targetCards.forEach((card, i) => {
    card.style.transition = `opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1) ${i * 45}ms, transform 0.5s cubic-bezier(0.25, 1, 0.5, 1) ${i * 45}ms`;
    // Thêm một frame chờ nhỏ để trình duyệt áp dụng hiệu ứng chuyển động
    requestAnimationFrame(() => {
      setTimeout(() => card.classList.add('ag-visible'), 20 + i * 45);
    });
  });

  // Điều khiển nút Xem thêm
  if (loadMoreBtn) {
    if (data.length > visibleCount) {
      loadMoreBtn.style.display = 'inline-flex';
    } else {
      loadMoreBtn.style.display = 'none';
    }
  }
}

function applyFilters() {
  const sourceData = (typeof allGamesData !== 'undefined') ? allGamesData : [];
  let filteredData = [...sourceData];

  if (currentSearch) {
    const term = currentSearch.toLowerCase();
    filteredData = filteredData.filter(g =>
      g.name.toLowerCase().includes(term) ||
      g.genre.toLowerCase().includes(term)
    );
  }

  if (currentGenre !== 'all') {
    filteredData = filteredData.filter(g =>
      g.genre.toLowerCase() === currentGenre.toLowerCase() ||
      (g.tags && g.tags.some(t => t.toLowerCase() === currentGenre.toLowerCase()))
    );
  }

  if (currentSort === 'price-asc') {
    filteredData.sort((a, b) => (a.disc > 0 ? a.sale : a.price) - (b.disc > 0 ? b.sale : b.price));
  } else if (currentSort === 'price-desc') {
    filteredData.sort((a, b) => (b.disc > 0 ? b.sale : b.price) - (a.disc > 0 ? a.sale : a.price));
  } else if (currentSort === 'name-az') {
    filteredData.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  }

  // Mỗi khi bộ lọc thay đổi, ta reset phân trang về 10
  visibleCount = 10;
  currentFilteredData = filteredData;
  renderAllGamesPage(currentFilteredData);
}

document.addEventListener('DOMContentLoaded', () => {
  const sourceData = (typeof allGamesData !== 'undefined') ? allGamesData : [];
  currentFilteredData = [...sourceData];

  // Đọc thể loại từ URL nếu có
  const urlParams = new URLSearchParams(window.location.search);
  const genreParam = urlParams.get('genre');
  if (genreParam) {
    currentGenre = genreParam;
  }

  renderHotGames();
  
  if (genreParam) {
    // Kích hoạt tab thể loại tương ứng
    const tabs = document.querySelectorAll('.ag-tab');
    tabs.forEach(t => {
      if (t.dataset.genre.toLowerCase() === genreParam.toLowerCase()) {
        tabs.forEach(tab => tab.classList.remove('active'));
        t.classList.add('active');
      }
    });
    applyFilters();

    // Tự động cuộn xuống phần all games nếu không phải tag "all"
    if (genreParam.toLowerCase() !== 'all') {
      setTimeout(() => {
        const allGamesSection = document.getElementById('all-games');
        if (allGamesSection) {
          allGamesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }
  } else {
    renderAllGamesPage(currentFilteredData);
  }

  // Gắn sự kiện cho nút Xem thêm
  const loadMoreBtn = document.getElementById('ag-load-more');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      // Bật hiệu ứng loading
      loadMoreBtn.classList.add('loading');
      loadMoreBtn.disabled = true;
      loadMoreBtn.innerHTML = `Đang tải <i class="fas fa-spinner fa-spin" style="margin-left: 6px;"></i>`;

      // Giả lập thời gian tải mượt mà (600ms)
      setTimeout(() => {
        visibleCount += 10; // tăng thêm 10 game mỗi lần click
        renderAllGamesPage(currentFilteredData, true);
        
        // Khôi phục trạng thái nút (nếu còn hiển thị tiếp)
        loadMoreBtn.classList.remove('loading');
        loadMoreBtn.disabled = false;
        loadMoreBtn.innerHTML = `Xem thêm <i class="fas fa-chevron-down" style="margin-left: 6px;"></i>`;
      }, 600);
    });
  }

  const searchInput = document.getElementById('ag-search');
  const clearBtn    = document.getElementById('ag-clear-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.trim();
      if (clearBtn) clearBtn.classList.toggle('show', currentSearch.length > 0);
      applyFilters();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      currentSearch = '';
      clearBtn.classList.remove('show');
      applyFilters();
    });
  }

  const tabs = document.querySelectorAll('.ag-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      currentGenre = this.dataset.genre;
      applyFilters();
    });
  });

  const sortSelect = document.getElementById('ag-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      currentSort = this.value;
      applyFilters();
    });
  }
});
