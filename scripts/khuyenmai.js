/* === LOGIC CHO TRANG KHUYẾN MÃI (khuyenmai.js) === */

// JQUERY USAGE: 1. Logic Đếm ngược thời gian Flash Sale sử dụng jQuery
$(document).ready(function() {
  const $hEl = $('#cd-h');
  const $mEl = $('#cd-m');
  const $sEl = $('#cd-s');
  if ($hEl.length === 0) return;

  const endTime = new Date().getTime() + (23 * 3600 + 45 * 60 + 30) * 1000;

  function update() {
    const diff = endTime - new Date().getTime();
    if (diff <= 0) { 
      $hEl.text('00'); 
      $mEl.text('00'); 
      $sEl.text('00'); 
      return; 
    }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    $hEl.text(String(h).padStart(2,'0'));
    $mEl.text(String(m).padStart(2,'0'));
    $sEl.text(String(s).padStart(2,'0'));
  }
  update();
  setInterval(update, 1000);
});

// 2. Logic hiển thị danh sách Game đang giảm giá
function renderSaleGames() {
  const grid = document.getElementById('sale-grid');
  const countNum = document.getElementById('sale-count-num');
  if (!grid) return;
  
  // Đã sửa lỗi: Dùng đúng biến gamesData từ file script.js
  if (typeof gamesData === 'undefined') {
    console.error("Không tìm thấy dữ liệu game. Hãy kiểm tra lại script.js");
    return;
  }

  // Lọc ra các game có phần trăm giảm giá (disc > 0)
  const saleGames = gamesData.filter(g => g.disc > 0 || (g.sale > 0 && g.sale < g.price));
  
  if (countNum) countNum.innerText = saleGames.length;

  grid.innerHTML = saleGames.map((g, index) => {
    // Tính toán phần trăm giảm giá nếu mảng thiếu thuộc tính disc
    const discountPercent = g.disc || Math.round((1 - g.sale / g.price) * 100);
    
    return `
      <div class="ag-card reveal-item" style="animation-delay: ${index * 0.1}s">
        <div class="ag-card-img">
          <img src="${g.img}" alt="${g.name}" loading="lazy" />
          <span class="ag-badge sale"><i class="fas fa-tag"></i> GIẢM SỐC</span>
          <span class="ag-disc-badge">-${discountPercent}%</span>
          <div class="ag-card-overlay"></div>
        </div>
        <div class="ag-card-body" style="position:relative;">
          <div class="ag-card-genre">${g.genre}</div>
          <div class="ag-card-name">${g.name}</div>
          <div class="ag-price-row">
            <span class="ag-price-old">${g.price.toLocaleString('vi-VN')}đ</span>
            <span class="ag-price-sale" style="color: #ff4d6d;">${g.sale.toLocaleString('vi-VN')}đ</span>
          </div>
          <div class="ag-actions" style="margin-top: 12px;">
            <button class="ag-btn-detail" onclick="openGameDetail(${g.id || g.id})"><i class="fas fa-info-circle"></i> Chi tiết</button>
            <button class="ag-btn-buy ripple" onclick="addToCartGlobal('${g.id || Math.random().toString(36)}', '${g.name.replace(/'/g, "\\'")}', ${g.sale > 0 ? g.sale : g.price}, '${g.img}')">
  <i class="fas fa-bolt"></i> Mua Ngay
</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  if (typeof observeReveal === 'function') {
    observeReveal();
  }
}

// JQUERY USAGE: 2. Kích hoạt render game khi tài liệu đã sẵn sàng
$(document).ready(function() {
  renderSaleGames();
});