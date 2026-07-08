/* === HỆ THỐNG GIAO DIỆN TƯƠNG TÁC & AUTH MODAL (auth-ui.js) === */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  injectUserDropdownStyles();
  injectCustomNotifyStyles(); // Bơm CSS giao diện thông báo cao cấp
  renderAuthUI();
  overrideCartCheckout();
  overrideLoginPopupSubmit();
  
  if (typeof authManager !== 'undefined') {
    const currentUser = authManager.getCurrentUser();
    if (currentUser && currentUser.role === 'admin') {
      injectAdminThemeStyles();
    }
  }
});

// ==========================================
// HỆ THỐNG GIAO DIỆN THÔNG BÁO CAO CẤP (CUSTOM NOTIFY SYSTEM)
// ==========================================
const umiaNotify = {
  // 1. Giao diện Toast (Thông báo tự ẩn góc màn hình)
  toast(message, type = 'success') {
    let container = document.getElementById('umia-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'umia-toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `umia-toast-item ${type}`;
    
    let icon = '<i class="fas fa-check-circle"></i>';
    if (type === 'error') icon = '<i class="fas fa-exclamation-triangle"></i>';
    if (type === 'warning') icon = '<i class="fas fa-exclamation-circle"></i>';

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-msg">${message}</div>
    `;
    container.appendChild(toast);

    setTimeout(() => { toast.classList.add('show'); }, 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => { toast.remove(); }, 300);
    }, 3500);
  },

  // 2. Giao diện Alert (Hộp thoại thông báo bắt buộc ấn đóng)
  alert(title, message, callback) {
    const oldBox = document.getElementById('umia-custom-alert');
    if (oldBox) oldBox.remove();

    const alertHTML = `
      <div class="popup-overlay open" id="umia-custom-alert" style="z-index: 20000;">
        <div class="popup-box notify-box animated-zoom">
          <div class="notify-header text-neon-blue"><i class="fas fa-info-circle"></i> ${title}</div>
          <div class="notify-body">${message}</div>
          <div class="notify-footer">
            <button class="btn-primary ripple btn-confirm-click" style="padding: 10px 24px;">Xác nhận</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', alertHTML);

    document.querySelector('#umia-custom-alert .btn-confirm-click').addEventListener('click', () => {
      document.getElementById('umia-custom-alert').remove();
      if (typeof callback === 'function') callback();
    });
  },

  // 3. Giao diện Confirm (Hộp thoại hỏi Xác nhận / Hủy bỏ)
  confirm(title, message, onConfirm, onCancel) {
    const oldBox = document.getElementById('umia-custom-confirm');
    if (oldBox) oldBox.remove();

    const confirmHTML = `
      <div class="popup-overlay open" id="umia-custom-confirm" style="z-index: 20000;">
        <div class="popup-box notify-box animated-zoom">
          <div class="notify-header text-neon-cyan"><i class="fas fa-question-circle"></i> ${title}</div>
          <div class="notify-body">${message}</div>
          <div class="notify-footer" style="display:flex; gap:12px; justify-content:flex-end;">
            <button class="btn-outline ripple btn-cancel-click" style="padding: 10px 20px;">Hủy bỏ</button>
            <button class="btn-primary ripple btn-confirm-click" style="padding: 10px 24px;">Đồng ý</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', confirmHTML);

    document.querySelector('#umia-custom-confirm .btn-confirm-click').addEventListener('click', () => {
      document.getElementById('umia-custom-confirm').remove();
      if (typeof onConfirm === 'function') onConfirm();
    });

    document.querySelector('#umia-custom-confirm .btn-cancel-click').addEventListener('click', () => {
      document.getElementById('umia-custom-confirm').remove();
      if (typeof onCancel === 'function') onCancel();
    });
  },

  // 4. Giao diện Prompt (Hộp thoại yêu cầu nhập dữ liệu)
  prompt(title, message, defaultValue, onConfirm, onCancel, options = {}) {
    const oldBox = document.getElementById('umia-custom-prompt');
    if (oldBox) oldBox.remove();

    const isTextArea = !!options.isTextArea;
    const inputHTML = isTextArea 
      ? `<textarea id="umia-prompt-input" style="width: 100%; height: 100px; padding: 10px 12px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 6px; color: #fff; font-size: 0.95rem; outline: none; transition: border-color 0.3s; resize: vertical; font-family: inherit;"></textarea>`
      : `<input type="text" id="umia-prompt-input" value="${defaultValue || ''}" style="width: 100%; padding: 10px 12px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 6px; color: #fff; font-size: 0.95rem; outline: none; transition: border-color 0.3s;" />`;

    const promptHTML = `
      <div class="popup-overlay open" id="umia-custom-prompt" style="z-index: 20000;">
        <div class="popup-box notify-box animated-zoom" style="max-width: 460px; width: 90%;">
          <div class="notify-header text-neon-blue"><i class="fas fa-edit"></i> ${title}</div>
          <div class="notify-body">
            <p style="margin-bottom: 12px; font-size: 0.9rem; color: var(--text-muted); line-height: 1.5;">${message}</p>
            ${inputHTML}
          </div>
          <div class="notify-footer" style="display:flex; gap:12px; justify-content:flex-end; margin-top: 15px;">
            <button class="btn-outline ripple btn-cancel-click" style="padding: 8px 18px; font-size: 0.85rem;">Hủy bỏ</button>
            <button class="btn-primary ripple btn-confirm-click" style="padding: 8px 22px; font-size: 0.85rem;">Đồng ý</button>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', promptHTML);

    const inputEl = document.getElementById('umia-prompt-input');
    if (inputEl) {
      if (isTextArea && defaultValue) {
        inputEl.value = defaultValue;
      }
      inputEl.focus();
      if (!isTextArea) {
        inputEl.select();
        inputEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const val = inputEl.value;
            document.getElementById('umia-custom-prompt').remove();
            if (typeof onConfirm === 'function') onConfirm(val);
          }
        });
      }
    }

    document.querySelector('#umia-custom-prompt .btn-confirm-click').addEventListener('click', () => {
      const val = inputEl.value;
      document.getElementById('umia-custom-prompt').remove();
      if (typeof onConfirm === 'function') onConfirm(val);
    });

    document.querySelector('#umia-custom-prompt .btn-cancel-click').addEventListener('click', () => {
      document.getElementById('umia-custom-prompt').remove();
      if (typeof onCancel === 'function') onCancel();
    });
  }
};

// 1. Thay đổi cụm nút Login/Register thành Số Dư, Giỏ Hàng và Dropdown Menu của Avatar cá nhân
function renderAuthUI() {
  const authButtonsContainer = document.querySelector('.auth-buttons');
  if (!authButtonsContainer) return;

  if (typeof authManager === 'undefined') return;
  const currentUser = authManager.getCurrentUser();

  if (currentUser) {
    const isAdmin = currentUser.role === 'admin';
    const balanceDisplay = isAdmin ? '<i class="fas fa-infinity"></i>' : `${currentUser.balance.toLocaleString('vi-VN')}đ`;

    // ĐÃ SỬA LỖI: Bổ sung nút giỏ hàng (.cart-toggle) đồng bộ với hệ thống comon.js gốc của bạn
    authButtonsContainer.innerHTML = `
      <div class="user-balance-display">
        <i class="fas fa-wallet" style="color: var(--neon-cyan)"></i>
        <span class="${isAdmin ? 'balance-infinity' : ''}">${balanceDisplay}</span>
      </div>
      
      ${isAdmin ? '' : `
      <button class="cart-toggle" onclick="openPopup('cart-sidebar')" style="background:var(--panel); border:1px solid var(--border); color:#fff; padding:8px 14px; border-radius:var(--radius-sm); margin-right:5px; cursor:pointer;">
        <i class="fas fa-shopping-cart" style="color: var(--neon-blue)"></i>
        <span class="cart-count" id="header-cart-count" style="margin-left:5px; color:var(--accent); font-weight:700;">0</span>
      </button>
      `}

      <div class="user-profile-dropdown" id="profile-dropdown">
        <button class="profile-trigger-btn" type="button">
          <i class="fas fa-user-circle"></i>
          <span class="user-nav-name">${currentUser.fullname.split(' ').pop()}</span>
          <i class="fas fa-chevron-down" style="font-size: 0.7rem; color: var(--text-muted)"></i>
        </button>
        <div class="dropdown-menu-box">
          <div class="dropdown-user-header">
            <strong>${currentUser.fullname}</strong>
            <small>${currentUser.email}</small>
          </div>
          <hr style="border-color: rgba(0,174,255,0.1); margin: 5px 0;">
          <a href="#" id="auth-menu-info"><i class="fas fa-id-card"></i> Thông tin tài khoản</a>
          ${isAdmin ? `
            <a href="#" id="auth-menu-dashboard"><i class="fas fa-chart-line"></i> Dashboard Quản Trị</a>
          ` : `
            <a href="#" id="auth-menu-deposit"><i class="fas fa-coins"></i> Nạp tiền vào ví ảo</a>
            <a href="#" id="auth-menu-history"><i class="fas fa-history"></i> Lịch sử mua game</a>
          `}
          <hr style="border-color: rgba(0,174,255,0.1); margin: 5px 0;">
          <a href="#" id="auth-menu-logout" class="logout-link"><i class="fas fa-sign-out-alt"></i> Đăng xuất</a>
        </div>
      </div>
    `;

    // Gọi cập nhật lại số lượng giỏ hàng hiển thị trên nút vừa tạo ra
    if (typeof renderCart === 'function') {
      renderCart();
    } else {
      const cart = JSON.parse(localStorage.getItem('umiagame_cart')) || [];
      const countEl = document.getElementById('header-cart-count');
      if (countEl) countEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    const trigger = authButtonsContainer.querySelector('.profile-trigger-btn');
    const dropdown = document.getElementById('profile-dropdown');
    
    if (trigger && dropdown) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('active');
      });
      document.addEventListener('click', () => dropdown.classList.remove('active'));
    }

    const btnInfo = document.getElementById('auth-menu-info');
    const btnDashboard = document.getElementById('auth-menu-dashboard');
    const btnDeposit = document.getElementById('auth-menu-deposit');
    const btnHistory = document.getElementById('auth-menu-history');
    const btnLogout = document.getElementById('auth-menu-logout');

    if (btnInfo) btnInfo.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('info'); });
    if (btnDashboard) btnDashboard.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('admin-dashboard'); });
    if (btnDeposit) btnDeposit.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('deposit'); });
    if (btnHistory) btnHistory.addEventListener('click', (e) => { e.preventDefault(); openAuthModal('history'); });
    if (btnLogout) btnLogout.addEventListener('click', (e) => { e.preventDefault(); authManager.logout(); });
  }
}

// 2. Chặn thêm game vào giỏ hàng và mở thẳng popup Đăng nhập nếu chưa đăng nhập
const originalAddToCart = window.addToCartGlobal;
window.addToCartGlobal = function(id, name, price, img) {
  if (typeof authManager === 'undefined') return;
  
  if (!authManager.getCurrentUser()) {
    umiaNotify.toast('⚠️ Vui lòng đăng nhập tài khoản để thực hiện mua game!', 'warning');
    if (typeof openPopup === 'function') openPopup('login-popup');
    return;
  }
  if (originalAddToCart) originalAddToCart(id, name, price, img);
};

// 3. Sự kiện lắng nghe nút Submit của Form Đăng nhập
function overrideLoginPopupSubmit() {
  const loginForm = document.getElementById('umia-login-inner-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const usernameOrEmail = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;

    if (!usernameOrEmail || !password) {
      umiaNotify.toast('Nhập đầy đủ tài khoản & mật khẩu!', 'warning');
      return;
    }

    if (typeof authManager === 'undefined') return;

    const res = authManager.login(usernameOrEmail, password);
    if (res.success) {
      if (res.user && res.user.role === 'admin') {
        if (typeof closePopup === 'function') closePopup('login-popup');
        showAdminLoginSuccessOverlay(() => {
          window.location.reload();
        });
      } else {
        umiaNotify.toast('🎮 Đăng nhập thành công! Đang tải lại...', 'success');
        setTimeout(() => window.location.reload(), 1000);
      }
    } else {
      umiaNotify.alert('Đăng nhập thất bại', res.message);
    }
  });
}

window.showCheckoutOrderPopup = function(cart, total, isTemp = false) {
  const oldPopup = document.getElementById('umia-checkout-popup');
  if (oldPopup) oldPopup.remove();

  if (typeof authManager === 'undefined') return;
  const user = authManager.getCurrentUser();
  if (!user) {
    umiaNotify.toast('🔑 Vui lòng đăng nhập trước khi thanh toán!', 'warning');
    openAuthModal('login');
    return;
  }

  const balanceDisplay = user.balance.toLocaleString('vi-VN') + 'đ';
  const remainingBalance = user.balance - total;
  const isBalanceEnough = remainingBalance >= 0;
  const remainingBalanceDisplay = isBalanceEnough 
    ? `${remainingBalance.toLocaleString('vi-VN')}đ`
    : `<span style="color: #ff4d6d; font-weight: bold;">Không đủ số dư (Thiếu ${(total - user.balance).toLocaleString('vi-VN')}đ)</span>`;

  // Build items HTML
  const itemsHTML = cart.map(item => `
    <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05); gap: 12px;">
      <div style="display: flex; align-items: center; gap: 10px; width: 70%;">
        <img src="${item.img}" style="width: 40px; height: 50px; object-fit: cover; border-radius: 4px; border: 1px solid var(--border); flex-shrink: 0;" />
        <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left;">
          <div style="font-weight: 700; color: #fff; font-size: 0.85rem;" title="${item.name}">${item.name}</div>
          <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 2px;">Đơn giá: ${item.price.toLocaleString('vi-VN')}đ</div>
        </div>
      </div>
      <div style="text-align: right; flex-shrink: 0; width: 30%;">
        <div style="font-size: 0.8rem; color: var(--neon-cyan); font-weight: 700;">x${item.quantity}</div>
        <div style="font-size: 0.8rem; color: #fff; font-weight: bold; margin-top: 1px;">${(item.price * item.quantity).toLocaleString('vi-VN')}đ</div>
      </div>
    </div>
  `).join('');

  // Lấy danh sách Voucher có sẵn từ LocalStorage để đề xuất cho khách hàng
  const coupons = JSON.parse(localStorage.getItem('umia_coupons')) || [];
  const activeCoupons = coupons.filter(c => c.status === 'Hoạt động' && c.used < c.qty);
  
  const voucherListHTML = activeCoupons.map(c => {
    const desc = c.type === 'percent' ? `Giảm ${c.value}%` : `Giảm ${c.value / 1000}k`;
    const minText = c.minSpend > 0 ? ` từ ${c.minSpend / 1000}k` : '';
    const isApplicable = total >= c.minSpend;
    const borderStyle = isApplicable 
      ? 'border: 1px dashed var(--neon-cyan); color: var(--neon-cyan); background: rgba(0, 242, 254, 0.05);' 
      : 'border: 1px dashed rgba(255,255,255,0.08); color: var(--text-muted); background: rgba(255,255,255,0.01); opacity: 0.5; cursor: not-allowed;';
    
    return `
      <div class="voucher-suggest-tag" data-code="${c.code}" data-applicable="${isApplicable}" style="font-size: 0.68rem; padding: 4px 8px; border-radius: 4px; cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; gap: 1px; text-align: left; ${borderStyle}" title="${isApplicable ? 'Nhấp để tự động áp dụng mã giảm giá này' : `Đơn hàng tối thiểu cần ${c.minSpend.toLocaleString('vi-VN')}đ`}">
        <span style="font-weight: 700; font-family: monospace; letter-spacing: 0.5px;">${c.code}</span>
        <span style="font-size: 0.6rem; color: #fff; opacity: 0.85;">${desc}${minText}</span>
      </div>
    `;
  }).join('');

  const popupHTML = `
    <div class="popup-overlay open" id="umia-checkout-popup" style="z-index: 15000; display: flex; align-items: center; justify-content: center;">
      <div class="popup-box animated-zoom" style="max-width: 520px; width: 95%; background: #0c0d12; border: 1px solid rgba(0, 174, 255, 0.25); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; max-height: 85vh; box-shadow: 0 24px 64px rgba(0,0,0,0.5), 0 0 60px rgba(0, 174, 255, 0.08);">
        <!-- Popup Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background: rgba(18, 19, 26, 0.9); border-bottom: 1px solid var(--border);">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:1.05rem; margin:0; display:flex; align-items:center; gap:10px;">
            <i class="fas fa-receipt" style="color: var(--neon-blue);"></i> XÁC NHẬN ĐƠN HÀNG
          </h4>
          <button onclick="document.getElementById('umia-checkout-popup').remove()" style="background:transparent; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem;"><i class="fas fa-times"></i></button>
        </div>

        <!-- Popup Body -->
        <div style="flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 15px;">
          <!-- 1. Customer Info -->
          <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border); border-radius: 8px; padding: 10px 15px;">
            <h5 style="color: var(--neon-blue); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; margin-top: 0; margin-bottom: 8px; display:flex; align-items:center; gap:6px;">
              <i class="fas fa-user"></i> Người mua
            </h5>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; font-size: 0.78rem; text-align: left;">
              <div><span style="color: var(--text-muted);">Khách hàng:</span> <strong style="color: #fff;">${user.fullname}</strong></div>
              <div><span style="color: var(--text-muted);">Tài khoản:</span> <strong style="color: #fff;">${user.username}</strong></div>
              <div style="grid-column: span 2;"><span style="color: var(--text-muted);">Số dư hiện tại:</span> <strong style="color: var(--neon-cyan);">${balanceDisplay}</strong></div>
            </div>
          </div>

          <!-- 2. Order Items -->
          <div>
            <h5 style="color: var(--neon-blue); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; margin-top: 0; margin-bottom: 8px; display:flex; align-items:center; gap:6px;">
              <i class="fas fa-shopping-bag"></i> Danh sách game (${cart.length})
            </h5>
            <div style="max-height: 180px; overflow-y: auto; border: 1px solid var(--border); border-radius: 8px; padding: 0 15px; background: rgba(0,0,0,0.2);">
              ${itemsHTML}
            </div>
          </div>

          <!-- 3. Payment Method -->
          <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border); border-radius: 8px; padding: 10px 15px;">
            <h5 style="color: var(--neon-blue); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; margin-top: 0; margin-bottom: 8px; display:flex; align-items:center; gap:6px;">
              <i class="fas fa-wallet"></i> Phương thức thanh toán
            </h5>
            <div style="display: flex; align-items: center; justify-content: space-between; border: 1px solid var(--neon-blue); background: rgba(0, 174, 255, 0.05); padding: 10px; border-radius: 6px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-coins" style="color: var(--neon-cyan); font-size: 1rem;"></i>
                <div style="text-align: left;">
                  <div style="color: #fff; font-weight: 700; font-size: 0.8rem;">Ví điện tử Umia Wallet</div>
                  <div style="color: var(--text-muted); font-size: 0.7rem; margin-top: 1px;">Thanh toán bằng số dư tài khoản của bạn</div>
                </div>
              </div>
              <input type="radio" checked style="accent-color: var(--neon-blue); transform: scale(1.1); pointer-events: none;" />
            </div>
          </div>

          <!-- 3.5 Voucher Section -->
          <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border); border-radius: 8px; padding: 10px 15px;">
            <h5 style="color: var(--neon-blue); font-size: 0.8rem; font-weight: 700; text-transform: uppercase; margin-top: 0; margin-bottom: 8px; display:flex; align-items:center; gap:6px;">
              <i class="fas fa-ticket-alt"></i> Nhập Mã Giảm Giá (Voucher)
            </h5>
            <div style="display: flex; gap: 8px;">
              <input type="text" id="umia-checkout-voucher-input" placeholder="Nhập mã voucher (ví dụ: UMIA50, GAMER20)..." style="flex: 1; padding: 8px 12px; background: rgba(18, 19, 26, 0.8); border: 1px solid var(--border); border-radius: 6px; color: #fff; font-size: 0.8rem; font-family: var(--font-main), sans-serif; outline: none; text-transform: uppercase;" />
              <button id="umia-btn-apply-voucher" style="padding: 8px 16px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 6px; color:#fff; font-weight:700; cursor:pointer; font-family: var(--font-main), sans-serif; font-size:0.8rem; transition: all 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='rgba(255,255,255,0.05)'">Áp Dụng</button>
            </div>
            
            <!-- Đề xuất Voucher có sẵn -->
            <div style="margin-top: 10px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 8px;">
              <div style="font-size: 0.68rem; color: var(--text-muted); text-align: left; margin-bottom: 6px;"><i class="fas fa-tags"></i> Mã giảm giá có sẵn dành cho bạn:</div>
              <div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-start;">
                ${voucherListHTML || '<span style="font-size:0.68rem; color:var(--text-muted);">Không có mã giảm giá nào hoạt động</span>'}
              </div>
            </div>
            
            <div id="umia-checkout-voucher-status" style="font-size: 0.72rem; margin-top: 6px; text-align: left; display: none;"></div>
          </div>

          <!-- 4. Price Breakdown & Balance Check -->
          <div style="display: flex; flex-direction: column; gap: 6px; border-top: 1px dashed var(--border); padding-top: 12px; margin-top: 5px;">
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.82rem;">
              <span style="color: var(--text-muted);">Tổng giá trị sản phẩm:</span>
              <span style="color: #fff; font-size: 0.85rem;" id="umia-checkout-subtotal">${total.toLocaleString('vi-VN')}đ</span>
            </div>
            <div id="umia-checkout-discount-row" style="display: none; justify-content: space-between; align-items: center; font-size: 0.82rem;">
              <span style="color: var(--text-muted);">Giảm giá voucher:</span>
              <strong style="color: #00d97e; font-size: 0.85rem;" id="umia-checkout-discount">-0đ</strong>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="color: var(--text-muted); font-size: 0.82rem;">Tổng thanh toán:</span>
              <strong style="color: #fff; font-size: 0.98rem;" id="umia-checkout-total-price">${total.toLocaleString('vi-VN')}đ</strong>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.82rem;">
              <span style="color: var(--text-muted);">Số dư còn lại:</span>
              <strong id="umia-checkout-remaining-balance">${remainingBalanceDisplay}</strong>
            </div>
          </div>
        </div>

        <!-- Popup Footer Actions -->
        <div style="display: flex; gap: 12px; justify-content: flex-end; padding: 12px 20px; background: rgba(18, 19, 26, 0.9); border-top: 1px solid var(--border);">
          <button onclick="document.getElementById('umia-checkout-popup').remove()" style="padding: 8px 18px; background: rgba(255,255,255,0.05); border: 1px solid var(--border); border-radius: 6px; color:#fff; font-weight:700; cursor:pointer; font-family: var(--font-main), sans-serif; font-size:0.8rem; transition: all 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='rgba(255,255,255,0.05)'">Hủy bỏ</button>
          
          <button id="umia-btn-checkout-confirm" style="padding: 8px 24px; background: ${isBalanceEnough ? 'linear-gradient(135deg, #00aeef 0%, #0072bc 100%)' : 'rgba(255,255,255,0.05)'}; border: 1px solid ${isBalanceEnough ? 'var(--neon-blue)' : 'var(--border)'}; border-radius: 6px; color: ${isBalanceEnough ? '#000' : 'var(--text-muted)'}; font-weight:800; cursor: ${isBalanceEnough ? 'pointer' : 'not-allowed'}; font-family: var(--font-main), sans-serif; font-size:0.8rem; transition: all 0.3s; display: flex; align-items: center; gap: 6px;" ${isBalanceEnough ? '' : 'disabled'}>
            <i class="fas fa-check-circle"></i> Xác Nhận Thanh Toán
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', popupHTML);

  let activeDiscount = 0;
  let appliedVoucherCode = '';

  // Đăng ký sự kiện nút Áp dụng Voucher
  const voucherInput = document.getElementById('umia-checkout-voucher-input');
  const applyVoucherBtn = document.getElementById('umia-btn-apply-voucher');
  const voucherStatus = document.getElementById('umia-checkout-voucher-status');
  const discountRow = document.getElementById('umia-checkout-discount-row');
  const discountValEl = document.getElementById('umia-checkout-discount');
  const totalPriceEl = document.getElementById('umia-checkout-total-price');
  const remainingBalanceEl = document.getElementById('umia-checkout-remaining-balance');
  const confirmBtn = document.getElementById('umia-btn-checkout-confirm');

  // Đăng ký sự kiện click chọn voucher gợi ý
  const suggestTags = document.querySelectorAll('.voucher-suggest-tag');
  suggestTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const isApplicable = tag.getAttribute('data-applicable') === 'true';
      if (!isApplicable) {
        const code = tag.getAttribute('data-code');
        voucherInput.value = code;
        applyVoucherBtn.click(); // Vẫn click để kích hoạt báo lỗi tối thiểu
        return;
      }
      const code = tag.getAttribute('data-code');
      voucherInput.value = code;
      applyVoucherBtn.click(); // Tự động áp dụng voucher khi click vào tag gợi ý!
    });
  });

  function updateOrderValues(discountAmount, voucherCode) {
    activeDiscount = discountAmount;
    appliedVoucherCode = voucherCode;

    const newTotal = Math.max(0, total - discountAmount);
    totalPriceEl.innerHTML = `${newTotal.toLocaleString('vi-VN')}đ`;

    if (discountAmount > 0) {
      discountRow.style.display = 'flex';
      discountValEl.innerHTML = `-${discountAmount.toLocaleString('vi-VN')}đ`;
    } else {
      discountRow.style.display = 'none';
    }

    const newRemaining = user.balance - newTotal;
    const isNewBalanceEnough = newRemaining >= 0;
    
    if (isNewBalanceEnough) {
      remainingBalanceEl.innerHTML = `${newRemaining.toLocaleString('vi-VN')}đ`;
      
      confirmBtn.disabled = false;
      confirmBtn.style.cursor = 'pointer';
      confirmBtn.style.background = 'linear-gradient(135deg, #00aeef 0%, #0072bc 100%)';
      confirmBtn.style.borderColor = 'var(--neon-blue)';
      confirmBtn.style.color = '#000';
    } else {
      remainingBalanceEl.innerHTML = `<span style="color: #ff4d6d; font-weight: bold;">Không đủ số dư (Thiếu ${(newTotal - user.balance).toLocaleString('vi-VN')}đ)</span>`;
      
      confirmBtn.disabled = true;
      confirmBtn.style.cursor = 'not-allowed';
      confirmBtn.style.background = 'rgba(255,255,255,0.05)';
      confirmBtn.style.borderColor = 'var(--border)';
      confirmBtn.style.color = 'var(--text-muted)';
    }
  }

  if (applyVoucherBtn) {
    applyVoucherBtn.addEventListener('click', () => {
      const code = voucherInput.value.trim().toUpperCase();
      if (!code) {
        voucherStatus.style.display = 'block';
        voucherStatus.style.color = '#ff4d6d';
        voucherStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> Vui lòng nhập mã giảm giá!';
        updateOrderValues(0, '');
        return;
      }

      // Đọc coupons từ LocalStorage
      const coupons = JSON.parse(localStorage.getItem('umia_coupons')) || [];
      const coupon = coupons.find(c => c.code.toUpperCase() === code);

      if (!coupon) {
        voucherStatus.style.display = 'block';
        voucherStatus.style.color = '#ff4d6d';
        voucherStatus.innerHTML = '<i class="fas fa-times-circle"></i> Mã giảm giá không tồn tại!';
        updateOrderValues(0, '');
        return;
      }

      if (coupon.status !== 'Hoạt động') {
        voucherStatus.style.display = 'block';
        voucherStatus.style.color = '#ff4d6d';
        voucherStatus.innerHTML = '<i class="fas fa-times-circle"></i> Mã giảm giá đã tạm dừng!';
        updateOrderValues(0, '');
        return;
      }

      if (coupon.used >= coupon.qty) {
        voucherStatus.style.display = 'block';
        voucherStatus.style.color = '#ff4d6d';
        voucherStatus.innerHTML = '<i class="fas fa-times-circle"></i> Mã giảm giá đã hết lượt sử dụng!';
        updateOrderValues(0, '');
        return;
      }

      if (total < coupon.minSpend) {
        voucherStatus.style.display = 'block';
        voucherStatus.style.color = '#ff4d6d';
        voucherStatus.innerHTML = `<i class="fas fa-info-circle"></i> Đơn hàng tối thiểu phải đạt ${coupon.minSpend.toLocaleString('vi-VN')}đ!`;
        updateOrderValues(0, '');
        return;
      }

      // Hợp lệ, tính toán mức giảm
      let discount = 0;
      if (coupon.type === 'percent') {
        discount = Math.floor(total * (coupon.value / 100));
      } else {
        discount = coupon.value;
      }

      voucherStatus.style.display = 'block';
      voucherStatus.style.color = '#00d97e';
      voucherStatus.innerHTML = `<i class="fas fa-check-circle"></i> Áp dụng thành công! Giảm -${discount.toLocaleString('vi-VN')}đ`;
      
      updateOrderValues(discount, coupon.code);
    });
  }

  // Bind Confirm Click
  confirmBtn.addEventListener('click', () => {
    const finalTotal = Math.max(0, total - activeDiscount);
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Đang xử lý...`;
    
    setTimeout(() => {
      const result = authManager.processPurchase(cart, finalTotal);
      const popupEl = document.getElementById('umia-checkout-popup');
      if (popupEl) popupEl.remove();
      
      if (result.success) {
        // Tăng lượt sử dụng voucher trong cơ sở dữ liệu LocalStorage
        if (appliedVoucherCode) {
          const coupons = JSON.parse(localStorage.getItem('umia_coupons')) || [];
          const index = coupons.findIndex(c => c.code.toUpperCase() === appliedVoucherCode.toUpperCase());
          if (index !== -1) {
            coupons[index].used += 1;
            localStorage.setItem('umia_coupons', JSON.stringify(coupons));
          }
        }

        umiaNotify.alert(
          'Thanh toán thành công 🎉', 
          'Giao dịch hoàn tất! Bản quyền CD-KEY của trò chơi đã được hệ thống lưu trữ an toàn trong mục "Lịch sử mua game" của bạn.',
          () => {
            if (!isTemp) {
              localStorage.setItem('umiagame_cart', JSON.stringify([]));
            }
            window.location.reload();
          }
        );
      } else {
        umiaNotify.alert('Giao dịch thất bại ❌', result.message, () => {
          if (result.message.includes('Số dư')) openAuthModal('deposit');
        });
      }
    }, 800);
  });
};

// 4. Liên kết trừ tiền xu ví ảo vào nút "Thanh toán" trong Giỏ hàng Sidebar
function overrideCartCheckout() {
  const interval = setInterval(() => {
    const checkoutBtn = document.querySelector('.cart-footer .btn-primary');
    if (checkoutBtn) {
      clearInterval(interval);
      
      const newCheckoutBtn = checkoutBtn.cloneNode(true);
      checkoutBtn.parentNode.replaceChild(newCheckoutBtn, checkoutBtn);

      newCheckoutBtn.addEventListener('click', () => {
        let cart = JSON.parse(localStorage.getItem('umiagame_cart')) || [];
        if (cart.length === 0) {
          umiaNotify.toast('🛒 Giỏ hàng của bạn đang trống!', 'warning');
          return;
        }

        if (typeof authManager === 'undefined') return;
        let total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
        
        // Đóng sidebar giỏ hàng để hiển thị popup đặt hàng
        const sidebar = document.getElementById('cart-sidebar');
        const overlay = document.getElementById('cart-overlay');
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('open');

        // Hiển thị popup thanh toán và xác nhận đơn hàng đẹp mắt
        window.showCheckoutOrderPopup(cart, total);
      });
    }
  }, 500);
}

// 5. Cửa sổ hiển thị Popup thông tin / Nạp tiền ảo / Thư viện Game Key cá nhân
window.openAuthModal = function(type) {
  const oldModal = document.getElementById('auth-custom-modal');
  if (oldModal) oldModal.remove();

  if (typeof authManager === 'undefined') return;
  const user = authManager.getCurrentUser();
  if (!user) return;

  let modalTitle = '';
  let modalBodyHTML = '';

  if (type === 'info') {
    const isAdmin = user.role === 'admin';
    const balanceDisplay = isAdmin ? '<i class="fas fa-infinity"></i>' : `${user.balance.toLocaleString('vi-VN')}đ`;
    
    // Tính toán Rank thành viên
    const history = user.purchaseHistory || [];
    let totalSpent = 0;
    history.forEach(item => {
      totalSpent += (item.price || 0) * (item.quantity || 1);
    });

    let memberTier = 'Đồng (Bronze)';
    let tierColor = '#cd7f32';
    let tierIcon = 'fa-medal';
    if (totalSpent >= 4000000) {
      memberTier = 'Kim Cương (Diamond VIP)';
      tierColor = '#b9f2ff';
      tierIcon = 'fa-gem';
    } else if (totalSpent >= 1500000) {
      memberTier = 'Vàng (Gold VIP)';
      tierColor = '#ffd700';
      tierIcon = 'fa-crown';
    } else if (totalSpent >= 500000) {
      memberTier = 'Bạc (Silver)';
      tierColor = '#c0c0c0';
      tierIcon = 'fa-award';
    }

    modalTitle = isAdmin ? '<i class="fas fa-user-shield"></i> Hồ Sơ Quản Trị Viên' : '<i class="fas fa-user-cog"></i> Hồ Sơ Cá Nhân';
    modalBodyHTML = `
      <div class="profile-tabs-wrapper">
        <div class="profile-tabs-header">
          <button class="profile-tab-btn active" id="tab-profile-overview" onclick="window.switchProfileTab('overview')">
            <i class="fas fa-id-card"></i> Thông tin chung
          </button>
          <button class="profile-tab-btn" id="tab-profile-security" onclick="window.switchProfileTab('security')">
            <i class="fas fa-shield-alt"></i> Bảo mật & Đổi MK
          </button>
        </div>

        <!-- Tab 1: Overview -->
        <div class="profile-tab-content active" id="profile-tab-content-overview">
          <div class="profile-header-card">
            <div class="profile-avatar-circle">
              <span>${user.fullname.charAt(0).toUpperCase()}</span>
            </div>
            <div class="profile-header-info">
              <div class="profile-header-name">${user.fullname}</div>
              <div class="profile-header-username">@${user.username}</div>
            </div>
          </div>

          <div class="profile-info-grid" id="profile-info-grid-container">
            <div class="profile-info-item">
              <span class="info-label"><i class="fas fa-user-tag"></i> Tên tài khoản:</span>
              <span class="info-value" style="color:var(--text-muted); font-family:monospace;">${user.username}</span>
            </div>
            <div class="profile-info-item">
              <span class="info-label"><i class="fas fa-id-card"></i> Họ và tên:</span>
              <span class="info-value" id="profile-disp-fullname">${user.fullname}</span>
            </div>
            <div class="profile-info-item">
              <span class="info-label"><i class="fas fa-envelope"></i> Email liên hệ:</span>
              <span class="info-value" id="profile-disp-email">${user.email}</span>
            </div>
            <div class="profile-info-item">
              <span class="info-label"><i class="fas fa-wallet"></i> Số dư ví ảo:</span>
              <span class="info-value text-cyan font-bold">${balanceDisplay}</span>
            </div>
            <div class="profile-info-item">
              <span class="info-label"><i class="fas fa-award"></i> Hạng thành viên:</span>
              <span class="info-value font-bold" style="color:${tierColor};"><i class="fas ${tierIcon}"></i> ${memberTier}</span>
            </div>
          </div>

          <!-- Edit Profile Form -->
          <form id="profile-edit-form" style="display:none;" onsubmit="window.saveProfileChanges(event)">
            <div class="profile-form-group">
              <label for="profile-edit-fullname">Họ và tên mới:</label>
              <input type="text" id="profile-edit-fullname" value="${user.fullname}" required minlength="3">
            </div>
            <div class="profile-form-group">
              <label for="profile-edit-email">Email liên hệ mới:</label>
              <input type="email" id="profile-edit-email" value="${user.email}" required>
            </div>
            <div class="profile-edit-actions">
              <button type="submit" class="profile-action-btn btn-save"><i class="fas fa-save"></i> Lưu Thay Đổi</button>
              <button type="button" class="profile-action-btn btn-cancel" onclick="window.toggleEditProfile(false)"><i class="fas fa-times"></i> Hủy</button>
            </div>
          </form>

          <div id="profile-overview-actions" style="margin-top: 15px; display: flex; gap: 10px;">
            <button class="profile-action-btn btn-edit" onclick="window.toggleEditProfile(true)" style="flex:1;">
              <i class="fas fa-user-edit"></i> Chỉnh sửa hồ sơ
            </button>
            ${isAdmin ? `
              <button class="profile-action-btn btn-dashboard" onclick="openAuthModal('admin-dashboard')" style="flex:1; background:linear-gradient(135deg, #00f2fe 0%, #4facfe 100%); color:#000;">
                <i class="fas fa-chart-line"></i> Dashboard Quản Trị
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Tab 2: Security & Password -->
        <div class="profile-tab-content" id="profile-tab-content-security">
          <form id="profile-security-form" onsubmit="window.changeUserPassword(event)">
            <div class="profile-form-group">
              <label for="profile-sec-old">Mật khẩu hiện tại:</label>
              <input type="password" id="profile-sec-old" placeholder="Nhập mật khẩu hiện tại..." required>
            </div>
            <div class="profile-form-group">
              <label for="profile-sec-new">Mật khẩu mới:</label>
              <input type="password" id="profile-sec-new" placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)..." required minlength="6">
            </div>
            <div class="profile-form-group">
              <label for="profile-sec-confirm">Xác nhận mật khẩu mới:</label>
              <input type="password" id="profile-sec-confirm" placeholder="Nhập lại mật khẩu mới..." required minlength="6">
            </div>
            <button type="submit" class="profile-action-btn btn-save" style="width: 100%; margin-top: 15px;">
              <i class="fas fa-key"></i> Cập Nhật Mật Khẩu
            </button>
          </form>
        </div>

        <!-- Footer Actions -->
        <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid var(--border); display:flex; justify-content:center; align-items:center;">
          <small style="color: var(--text-muted); font-style:italic;">* Local Database Mockup System</small>
        </div>
      </div>
    `;
  } else if (type === 'admin-dashboard') {
    if (!user || user.role !== 'admin') {
      umiaNotify.alert('Lỗi truy cập ❌', 'Bạn không có quyền truy cập vào bảng điều khiển quản trị!');
      return;
    }
    
    injectAdminThemeStyles();
    
    const adminModalHTML = `
      <div class="popup-overlay open" id="auth-custom-modal" style="z-index: 10500; display: flex; align-items: center; justify-content: center;">
        <div class="popup-box animated-zoom" style="max-width: 1250px; width: 95%; padding: 0; background: #0c0d12; border: 1px solid rgba(255, 30, 39, 0.25); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; height: 90vh; max-height: 90vh; box-shadow: 0 24px 64px rgba(0,0,0,0.5), 0 0 60px rgba(255, 30, 39, 0.08);">
          <!-- Custom Admin Header -->
          <div class="admin-custom-header" style="display: flex; justify-content: space-between; align-items: center; padding: 15px 25px; background: rgba(18, 19, 26, 0.9); border-bottom: 1px solid rgba(255, 30, 39, 0.2); position: relative; width: 100%; flex-shrink: 0;">
            <!-- Left: Logo and Name -->
            <div style="display: flex; align-items: center; gap: 15px;">
              <div class="admin-logo" style="display: flex; align-items: center; gap: 8px; font-family: var(--font-brand), sans-serif; font-weight: 800; font-size: 1.25rem; color: #fff; letter-spacing: 1px;">
                <i class="fas fa-gamepad" style="color: #FF1E27; filter: drop-shadow(0 0 6px rgba(255,30,39,0.6));"></i>
                <span>UMIA<span style="color: #FF1E27; text-shadow: 0 0 10px rgba(255,30,39,0.6);">GAME</span></span>
              </div>
              <div style="width: 1px; height: 20px; background: rgba(255,255,255,0.15);"></div>
              <div class="admin-header-nav" style="display: flex; gap: 15px;">
                <a href="#" class="admin-header-nav-item active" data-nav="dashboard" onclick="window.switchAdminSidebar('dashboard', this)">Dashboard</a>
                <a href="#" class="admin-header-nav-item" data-nav="games" onclick="window.switchAdminSidebar('games', this)">Game</a>
                <a href="#" class="admin-header-nav-item" data-nav="orders" onclick="window.switchAdminSidebar('orders', this)">Đơn hàng</a>
                <a href="#" class="admin-header-nav-item" data-nav="users" onclick="window.switchAdminSidebar('users', this)">Khách hàng</a>
                <a href="#" class="admin-header-nav-item" data-nav="keys" onclick="window.switchAdminSidebar('keys', this)">Kho Key</a>
              </div>
            </div>
            <!-- Right: Close Button -->
            <div style="display: flex; align-items: center; gap: 15px;">
              <span style="font-size: 0.8rem; color: var(--text-muted); background: rgba(255,255,255,0.05); padding: 4px 10px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.05); font-family: var(--font-main), sans-serif; font-weight: 600;">
                <i class="fas fa-user-shield" style="color: #FF1E27;"></i> Admin Panel
              </span>
              <button class="admin-popup-close-btn" onclick="document.getElementById('auth-custom-modal').remove()" style="background: transparent; border: none; color: var(--text-muted); font-size: 1.2rem; cursor: pointer; transition: color 0.3s; line-height: 1;"><i class="fas fa-times"></i></button>
            </div>
          </div>
          
          <!-- Main Layout: Sidebar & Content -->
          <div style="display: flex; flex: 1; overflow: hidden; height: calc(90vh - 56px); width: 100%;">
            <!-- Left Sidebar Menu -->
            <div class="admin-sidebar" style="width: 240px; background: rgba(13, 14, 20, 0.95); border-right: 1px solid rgba(255, 30, 39, 0.15); display: flex; flex-direction: column; justify-content: space-between; padding: 20px 10px; flex-shrink: 0;">
              <div style="display: flex; flex-direction: column; gap: 4px; overflow-y: auto;">
                <a href="#" class="admin-sidebar-item active" data-tab="dashboard" onclick="window.switchAdminSidebar('dashboard', this)">
                  Dashboard
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="games" onclick="window.switchAdminSidebar('games', this)">
                  Quản lý game
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="keys" onclick="window.switchAdminSidebar('keys', this)">
                  Quản lý Kho Key
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="orders" onclick="window.switchAdminSidebar('orders', this)">
                  Đơn hàng
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="users" onclick="window.switchAdminSidebar('users', this)">
                  Người dùng
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="discounts" onclick="window.switchAdminSidebar('discounts', this)">
                  Mã giảm giá
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="news" onclick="window.switchAdminSidebar('news', this)">
                  Tin tức
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="support" onclick="window.switchAdminSidebar('support', this)">
                  Hỗ trợ khách hàng
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="reviews" onclick="window.switchAdminSidebar('reviews', this)">
                  Đánh giá
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="reports" onclick="window.switchAdminSidebar('reports', this)">
                  Báo cáo
                </a>
                <a href="#" class="admin-sidebar-item" data-tab="settings" onclick="window.switchAdminSidebar('settings', this)">
                  Cài đặt
                </a>
              </div>
              
              <div style="padding: 10px 5px 0 5px; border-top: 1px solid rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;">
                <small style="color: var(--text-muted); font-size: 0.7rem; font-family: var(--font-main), sans-serif;">v2.5 Premium</small>
                <button onclick="umiaNotify.confirm('Đăng xuất Admin', 'Bạn có chắc chắn muốn đăng xuất tài khoản quản trị?', () => { authManager.logout(); document.getElementById('auth-custom-modal').remove(); })" style="background:transparent; border:none; color:#FF1E27; font-size:0.75rem; cursor:pointer; font-weight:700; font-family: var(--font-main), sans-serif; display: flex; align-items: center; gap: 4px;"><i class="fas fa-sign-out-alt"></i> Đăng xuất</button>
              </div>
            </div>
            
            <!-- Right Content Area -->
            <div id="admin-main-content-scroll" style="flex: 1; padding: 25px; overflow-y: auto; background: #08090d; display: flex; flex-direction: column; gap: 20px;">
              <!-- Loaded dynamically -->
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', adminModalHTML);
    setTimeout(() => {
      window.switchAdminSidebar('dashboard');
    }, 50);
    return;
  } else if (type === 'deposit') {
    modalTitle = '<i class="fas fa-wallet"></i> Cổng Nạp Tiền An Toàn';
    modalBodyHTML = `
      <div class="deposit-container">
        <div class="deposit-layout">
          <!-- Left Column: Settings -->
          <div class="deposit-column">
            <div class="deposit-section-title">
              <i class="fas fa-wallet"></i> Chọn phương thức nạp
            </div>
            <div class="deposit-methods-grid">
              <div class="deposit-method-card active" id="method-card-vietqr" onclick="window.changeDepositMethod('vietqr')">
                <div class="deposit-method-logo">
                  <i class="fas fa-university" style="font-size:1.6rem; color:var(--neon-blue);"></i>
                </div>
                <span>Chuyển khoản VietQR</span>
              </div>
              <div class="deposit-method-card" id="method-card-momo" onclick="window.changeDepositMethod('momo')">
                <div class="deposit-method-logo">
                  <svg viewBox="0 0 100 100" width="28" height="28" style="background:#a50064; border-radius:6px; padding:3px; display:block;">
                    <text x="50" y="62" fill="white" font-family="sans-serif" font-weight="bold" font-size="38" text-anchor="middle">Mo</text>
                  </svg>
                </div>
                <span>Ví điện tử MoMo</span>
              </div>
              <div class="deposit-method-card" id="method-card-zalopay" onclick="window.changeDepositMethod('zalopay')">
                <div class="deposit-method-logo">
                  <svg viewBox="0 0 100 100" width="28" height="28" style="background:#00c2f8; border-radius:6px; padding:3px; display:block;">
                    <text x="50" y="62" fill="white" font-family="sans-serif" font-weight="bold" font-size="38" text-anchor="middle">ZP</text>
                  </svg>
                </div>
                <span>Ví ZaloPay</span>
              </div>
              <div class="deposit-method-card" id="method-card-thecao" onclick="window.changeDepositMethod('thecao')">
                <div class="deposit-method-logo">
                  <i class="fas fa-mobile-alt" style="font-size:1.6rem; color:#ffb100;"></i>
                </div>
                <span>Thẻ cào điện thoại</span>
              </div>
            </div>

            <div class="deposit-section-title">
              <i class="fas fa-coins"></i> Chọn số tiền nạp
            </div>
            <div class="deposit-amount-grid">
              <button class="deposit-amount-btn" id="btn-amount-50k" onclick="window.changeDepositAmount(50000, true)">50K</button>
              <button class="deposit-amount-btn active" id="btn-amount-100k" onclick="window.changeDepositAmount(100000, true)">100K</button>
              <button class="deposit-amount-btn" id="btn-amount-200k" onclick="window.changeDepositAmount(200000, true)">200K</button>
              <button class="deposit-amount-btn" id="btn-amount-500k" onclick="window.changeDepositAmount(500000, true)">500K</button>
              <button class="deposit-amount-btn" id="btn-amount-1m" onclick="window.changeDepositAmount(1000000, true)">1M</button>
              <button class="deposit-amount-btn" id="btn-amount-2m" onclick="window.changeDepositAmount(2000000, true)">2M</button>
            </div>
            <div class="deposit-custom-amount-wrapper">
              <input type="number" id="deposit-custom-amount" placeholder="Nhập số tiền khác (tối thiểu 10.000đ)..." min="10000" step="10000" oninput="window.handleAmountInput(this)">
              <span>đ</span>
            </div>
          </div>
          
          <!-- Right Column: Info & QR Code -->
          <div class="deposit-column" id="deposit-details-panel">
            <!-- Rendered dynamically via JS -->
          </div>
        </div>
      </div>
    `;
  } else if (type === 'history') {
    modalTitle = '<i class="fas fa-folder-open"></i> Thư Viện Game Bản Quyền';
    const history = user.purchaseHistory || [];
    
    if (history.length === 0) {
      modalBodyHTML = `
        <div style="text-align:center; padding:40px 10px; color:var(--text-muted);">
          <i class="fas fa-ghost" style="font-size:2.5rem; margin-bottom:10px; color:rgba(255,255,255,0.15)"></i>
          <p>Bạn chưa sở hữu game nào trên tài khoản này.</p>
        </div>
      `;
    } else {
      // Tính toán thống kê
      let totalSpent = 0;
      history.forEach(item => {
        const price = item.price || 0;
        const qty = item.quantity || 1;
        totalSpent += price * qty;
      });

      let memberTier = 'Đồng (Bronze)';
      let tierColor = '#cd7f32';
      let tierIcon = 'fa-medal';
      if (totalSpent >= 4000000) {
        memberTier = 'Kim Cương (Diamond VIP)';
        tierColor = '#b9f2ff';
        tierIcon = 'fa-gem';
      } else if (totalSpent >= 1500000) {
        memberTier = 'Vàng (Gold VIP)';
        tierColor = '#ffd700';
        tierIcon = 'fa-crown';
      } else if (totalSpent >= 500000) {
        memberTier = 'Bạc (Silver)';
        tierColor = '#c0c0c0';
        tierIcon = 'fa-award';
      }

      const cardsHTML = history.map(item => {
        const info = window.getGameInfoByName(item.name);
        const price = item.price || 0;
        const costDisplay = price > 0 ? `${(price * item.quantity).toLocaleString('vi-VN')}đ` : 'Miễn phí';
        
        return `
          <div class="history-game-card" data-gamename="${item.name.toLowerCase()}">
            <div class="history-card-img-wrap">
              <img src="${info.img}" alt="${item.name}">
            </div>
            
            <div class="history-card-details">
              <div class="history-game-title">${item.name}</div>
              <div class="history-game-genre">${info.genre}</div>
              <div class="history-game-meta">
                <span><i class="far fa-calendar-alt"></i> ${item.date}</span>
                <span><i class="fas fa-shopping-cart"></i> x${item.quantity}</span>
                <span><i class="fas fa-tag"></i> ${costDisplay}</span>
              </div>
            </div>
            
            <div class="history-card-actions">
              <div class="history-key-container">
                <span class="key-label">Mã kích hoạt Key:</span>
                <div class="key-box-wrap">
                  <span class="key-box">${item.keyGame}</span>
                  <button class="key-copy-btn" id="btn-copy-key-${item.keyGame}" onclick="window.copyGameKey('${item.keyGame}', 'btn-copy-key-${item.keyGame}')" title="Copy Key">
                    <i class="far fa-copy"></i>
                  </button>
                </div>
              </div>
              <a href="${window.getSteamUrl ? window.getSteamUrl(item.name) : 'https://store.steampowered.com'}" target="_blank" class="history-play-btn" style="text-decoration: none;">
                <i class="fab fa-steam"></i> Tải Game
              </a>
            </div>
          </div>
        `;
      }).join('');

      modalBodyHTML = `
        <div class="history-stats-banner">
          <div class="history-stat-box">
            <span class="stat-label">Game sở hữu</span>
            <span class="stat-value text-cyan">${history.length}</span>
          </div>
          <div class="history-stat-box">
            <span class="stat-label">Tổng chi tiêu</span>
            <span class="stat-value text-purple">${totalSpent.toLocaleString('vi-VN')}đ</span>
          </div>
          <div class="history-stat-box">
            <span class="stat-label">Hạng thành viên</span>
            <span class="stat-value" style="color:${tierColor};"><i class="fas ${tierIcon}"></i> ${memberTier}</span>
          </div>
        </div>

        <div class="history-search-wrapper">
          <i class="fas fa-search search-icon"></i>
          <input type="text" id="history-search-input" placeholder="Tìm kiếm game trong thư viện..." oninput="window.filterHistoryList()">
        </div>

        <div class="auth-history-scroll" id="history-list-container" style="max-height: 380px; overflow-y: auto; padding-right: 4px;">
          ${cardsHTML}
        </div>
      `;
    }
  }

  let modalWidth = '500px';
  if (type === 'admin-dashboard') {
    modalWidth = '900px';
  } else if (type === 'deposit') {
    modalWidth = '750px';
  } else if (type === 'history') {
    modalWidth = '700px';
  }

  const modalHTML = `
    <div class="popup-overlay open" id="auth-custom-modal" style="z-index: 10500;">
      <div class="popup-box animated-zoom" style="max-width: ${modalWidth}; width: 90%;">
        <button class="popup-close" onclick="document.getElementById('auth-custom-modal').remove()"><i class="fas fa-times"></i></button>
        <h3 style="border-bottom:1px solid var(--border); padding-bottom:10px; margin-bottom:15px; color:var(--neon-blue); font-family:var(--font-title);">${modalTitle}</h3>
        <div>${modalBodyHTML}</div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  if (type === 'deposit') {
    window.initDepositUI();
  }
};

window.initDepositUI = function() {
  window.depositState = {
    method: 'vietqr',
    amount: 100000,
    carrier: 'viettel',
    secondsLeft: 900
  };
  window.startDepositTimer();
  window.renderDepositDetails();
};

window.changeDepositMethod = function(method) {
  window.depositState.method = method;
  
  // Cập nhật class active cho các phương thức
  document.querySelectorAll('.deposit-method-card').forEach(card => card.classList.remove('active'));
  const activeCard = document.getElementById(`method-card-${method}`);
  if (activeCard) activeCard.classList.add('active');

  window.renderDepositDetails();
  
  if (method === 'vietqr' || method === 'momo' || method === 'zalopay') {
    window.startDepositTimer();
  } else {
    if (window.depositTimerInterval) {
      clearInterval(window.depositTimerInterval);
    }
  }
};

window.changeDepositAmount = function(amount, isPreset) {
  window.depositState.amount = parseInt(amount);

  if (isPreset) {
    // Xóa nội dung trong ô nhập tiền tùy chỉnh
    const input = document.getElementById('deposit-custom-amount');
    if (input) input.value = '';

    // Cập nhật class active cho các nút chọn nhanh
    document.querySelectorAll('.deposit-amount-btn').forEach(btn => btn.classList.remove('active'));
    
    let btnId = '';
    if (amount === 50000) btnId = 'btn-amount-50k';
    else if (amount === 100000) btnId = 'btn-amount-100k';
    else if (amount === 200000) btnId = 'btn-amount-200k';
    else if (amount === 500000) btnId = 'btn-amount-500k';
    else if (amount === 1000000) btnId = 'btn-amount-1m';
    else if (amount === 2000000) btnId = 'btn-amount-2m';

    const activeBtn = document.getElementById(btnId);
    if (activeBtn) activeBtn.classList.add('active');
  }

  window.renderDepositDetails();
};

window.handleAmountInput = function(inputEl) {
  const val = parseInt(inputEl.value);
  if (!val || val < 10000) return; // Tối thiểu 10.000đ

  // Xóa class active của các nút chọn nhanh
  document.querySelectorAll('.deposit-amount-btn').forEach(btn => btn.classList.remove('active'));

  window.depositState.amount = val;

  clearTimeout(window.amountInputTimeout);
  const qrLoader = document.getElementById('deposit-qr-loader');
  if (qrLoader) {
    qrLoader.style.display = 'flex';
    qrLoader.querySelector('span').innerText = 'Đang cập nhật...';
  }

  window.amountInputTimeout = setTimeout(() => {
    window.renderDepositDetails();
  }, 500);
};

window.changeDepositCarrier = function(carrier) {
  window.depositState.carrier = carrier;
  window.renderDepositDetails();
};

window.copyDepositInfo = function(text, btnId) {
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById(btnId);
    if (btn) {
      const originalText = btn.innerText;
      btn.innerText = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.remove('copied');
      }, 1500);
    }
  }).catch(err => {
    console.error('Lỗi khi sao chép: ', err);
  });
};

window.startDepositTimer = function() {
  if (window.depositTimerInterval) {
    clearInterval(window.depositTimerInterval);
  }
  
  window.depositState.secondsLeft = 900; // 15 phút
  
  window.depositTimerInterval = setInterval(() => {
    // Kiểm tra xem popup còn tồn tại trong DOM không
    const modal = document.getElementById('auth-custom-modal');
    if (!modal) {
      clearInterval(window.depositTimerInterval);
      return;
    }

    window.depositState.secondsLeft--;
    
    if (window.depositState.secondsLeft <= 0) {
      clearInterval(window.depositTimerInterval);
      const display = document.getElementById('deposit-timer-display');
      if (display) display.innerHTML = '<span style="color:var(--accent);">Giao dịch đã hết hạn!</span>';
      return;
    }

    const minutes = Math.floor(window.depositState.secondsLeft / 60);
    const seconds = window.depositState.secondsLeft % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    const display = document.getElementById('deposit-timer-display');
    if (display) {
      display.innerText = `Giao dịch hết hạn sau: ${timeString}`;
    }
  }, 1000);
};

window.confirmDeposit = function() {
  const panel = document.getElementById('deposit-details-panel');
  if (!panel) return;

  // Render một lớp phủ xác thực mô phỏng
  const overlay = document.createElement('div');
  overlay.className = 'deposit-verify-overlay';
  overlay.innerHTML = `
    <i class="fas fa-circle-notch fa-spin" style="font-size: 2.5rem; color: var(--neon-cyan);"></i>
    <div style="font-weight: 700; font-size: 1.1rem; text-align: center;">Đang xác thực giao dịch...</div>
    <div style="font-size: 0.8rem; color: var(--text-muted);">Hệ thống đang kiểm tra phản hồi từ ngân hàng</div>
  `;
  panel.querySelector('.deposit-details-box').appendChild(overlay);

  setTimeout(() => {
    if (typeof authManager !== 'undefined') {
      const amount = window.depositState.amount;
      authManager.deposit(amount);
      document.getElementById('auth-custom-modal')?.remove(); 
      
      umiaNotify.alert(
        'Nạp tiền thành công 🎉', 
        `Hệ thống ví điện tử mô phỏng đã cộng thêm <span style="color:var(--neon-green);font-weight:bold;">+${amount.toLocaleString('vi-VN')}đ</span> vào tài khoản của bạn.`,
        () => { window.location.reload(); }
      );
    }
  }, 1800);
};

window.confirmCardDeposit = function(event) {
  event.preventDefault();
  const pin = document.getElementById('deposit-card-pin').value.trim();
  const serial = document.getElementById('deposit-card-serial').value.trim();
  
  if (!pin || !serial) {
    umiaNotify.toast('Vui lòng nhập đầy đủ Mã thẻ và Số Serial!', 'error');
    return;
  }

  const panel = document.getElementById('deposit-details-panel');
  if (!panel) return;

  // Lớp phủ xác thực mô phỏng nạp thẻ cào
  const overlay = document.createElement('div');
  overlay.className = 'deposit-verify-overlay';
  overlay.innerHTML = `
    <i class="fas fa-circle-notch fa-spin" style="font-size: 2.5rem; color: var(--neon-cyan);"></i>
    <div style="font-weight: 700; font-size: 1.1rem; text-align: center;">Đang kiểm tra thẻ nạp...</div>
    <div style="font-size: 0.8rem; color: var(--text-muted);">Vui lòng chờ trong giây lát</div>
  `;
  panel.querySelector('.deposit-details-box').appendChild(overlay);

  setTimeout(() => {
    if (typeof authManager !== 'undefined') {
      const amount = window.depositState.amount;
      authManager.deposit(amount);
      document.getElementById('auth-custom-modal')?.remove(); 
      
      umiaNotify.alert(
        'Nạp tiền thành công 🎉', 
        `Nạp thẻ cào thành công! Số dư ví của bạn đã được cộng thêm <span style="color:var(--neon-green);font-weight:bold;">+${amount.toLocaleString('vi-VN')}đ</span>.`,
        () => { window.location.reload(); }
      );
    }
  }, 1800);
};

window.renderDepositDetails = function() {
  const panel = document.getElementById('deposit-details-panel');
  if (!panel) return;

  const state = window.depositState;
  const user = authManager.getCurrentUser();
  if (!user) return;

  if (state.method === 'vietqr' || state.method === 'momo' || state.method === 'zalopay') {
    let methodText = '';
    let accountNo = '0868402972';
    let accountName = 'NGUYEN ANH TUAN';
    let qrUrl = '';
    let iconClass = '';
    let iconColor = '';
    
    if (state.method === 'vietqr') {
      methodText = 'Ngân hàng MB Bank';
      qrUrl = `https://img.vietqr.io/image/mbbank-0868402972-compact2.jpg?amount=${state.amount}&addInfo=UMIA%20${user.username}&accountName=NGUYEN%20ANH%20TUAN`;
      iconClass = 'fas fa-university';
      iconColor = 'var(--neon-blue)';
    } else if (state.method === 'momo') {
      methodText = 'Ví điện tử MoMo';
      qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=2|99|0868402972|NGUYEN%20ANH%20TUAN|nguyenanhtuan@gmail.com|0|0|${state.amount}|UMIA%20${user.username}`;
      iconClass = 'fas fa-wallet';
      iconColor = '#a50064';
    } else if (state.method === 'zalopay') {
      methodText = 'Ví điện tử ZaloPay';
      qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=ZaloPay%20to%200868402972%20Amount%20${state.amount}%20Msg%20UMIA%20${user.username}`;
      iconClass = 'fas fa-wallet';
      iconColor = '#00c2f8';
    }

    panel.innerHTML = `
      <div class="deposit-details-box">
        <div class="deposit-qr-container">
          <div class="deposit-qr-loader" id="deposit-qr-loader">
            <i class="fas fa-spinner fa-spin"></i>
            <span>Đang tạo mã QR...</span>
          </div>
          <img id="deposit-qr-img" src="${qrUrl}" alt="QR Thanh toán" onload="document.getElementById('deposit-qr-loader').style.display='none'">
        </div>
        
        <div class="deposit-timer-alert">
          <i class="far fa-clock"></i>
          <span id="deposit-timer-display">Giao dịch hết hạn sau: 15:00</span>
        </div>

        <div class="deposit-info-rows">
          <div class="deposit-info-row">
            <span class="deposit-info-label">Kênh nạp:</span>
            <span class="deposit-info-val"><i class="${iconClass}" style="color:${iconColor}; margin-right:4px;"></i> ${methodText}</span>
          </div>
          <div class="deposit-info-row">
            <span class="deposit-info-label">Chủ tài khoản:</span>
            <span class="deposit-info-val">${accountName}</span>
          </div>
          <div class="deposit-info-row">
            <span class="deposit-info-label">${state.method === 'vietqr' ? 'Số tài khoản' : 'Số điện thoại'}:</span>
            <div class="deposit-info-val-wrap">
              <span class="deposit-info-val" id="deposit-val-acc">${accountNo}</span>
              <button class="deposit-copy-btn" id="btn-copy-acc" onclick="window.copyDepositInfo('${accountNo}', 'btn-copy-acc')">Copy</button>
            </div>
          </div>
          <div class="deposit-info-row">
            <span class="deposit-info-label">Số tiền nạp:</span>
            <span class="deposit-info-val" style="color:var(--neon-cyan);">${state.amount.toLocaleString('vi-VN')} đ</span>
          </div>
          <div class="deposit-info-row">
            <span class="deposit-info-label">Nội dung CK:</span>
            <div class="deposit-info-val-wrap">
              <span class="deposit-info-val" style="color:var(--neon-blue);" id="deposit-val-msg">UMIA ${user.username}</span>
              <button class="deposit-copy-btn" id="btn-copy-msg" onclick="window.copyDepositInfo('UMIA ${user.username}', 'btn-copy-msg')">Copy</button>
            </div>
          </div>
        </div>

        <div class="deposit-status-waiting">
          <i class="fas fa-circle-notch fa-spin"></i>
          <span>Đang chờ chuyển khoản trực tuyến...</span>
        </div>

        <button class="deposit-submit-btn btn-qr" onclick="window.confirmDeposit()">
          <i class="fas fa-check-circle"></i> Tôi Đã Chuyển Khoản Thành Công
        </button>
      </div>
    `;
    
    // Đồng bộ lại text đồng hồ đếm ngược tức thì nếu đang chạy
    if (window.depositState.secondsLeft > 0) {
      const minutes = Math.floor(window.depositState.secondsLeft / 60);
      const seconds = window.depositState.secondsLeft % 60;
      const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      const display = document.getElementById('deposit-timer-display');
      if (display) display.innerText = `Giao dịch hết hạn sau: ${timeString}`;
    }
  } else if (state.method === 'thecao') {
    panel.innerHTML = `
      <div class="deposit-details-box" style="justify-content: flex-start;">
        <div class="deposit-section-title" style="align-self: flex-start; margin-bottom: 8px;">
          <i class="fas fa-mobile-alt"></i> Chọn nhà mạng thẻ cào
        </div>
        
        <div class="deposit-card-logo-grid">
          <div class="deposit-card-logo-item ${state.carrier === 'viettel' ? 'active' : ''}" onclick="window.changeDepositCarrier('viettel')">
            <span class="carrier-name carrier-viettel">Viettel</span>
          </div>
          <div class="deposit-card-logo-item ${state.carrier === 'mobifone' ? 'active' : ''}" onclick="window.changeDepositCarrier('mobifone')">
            <span class="carrier-name carrier-mobi">Mobifone</span>
          </div>
          <div class="deposit-card-logo-item ${state.carrier === 'vinaphone' ? 'active' : ''}" onclick="window.changeDepositCarrier('vinaphone')">
            <span class="carrier-name carrier-vina">Vinaphone</span>
          </div>
        </div>

        <form class="deposit-card-form" id="deposit-card-form" onsubmit="window.confirmCardDeposit(event)">
          <div class="deposit-form-group">
            <label>Mệnh giá thẻ cào:</label>
            <span style="font-size:0.9rem; font-weight:700; color:var(--neon-cyan);">${state.amount.toLocaleString('vi-VN')} đ (Đồng bộ số tiền chọn)</span>
          </div>
          
          <div class="deposit-form-group">
            <label for="deposit-card-pin">Mã thẻ (PIN):</label>
            <input type="text" id="deposit-card-pin" placeholder="Nhập mã thẻ cào..." required pattern="[a-zA-Z0-9]{10,18}" title="Mã thẻ từ 10 đến 18 ký tự">
          </div>

          <div class="deposit-form-group">
            <label for="deposit-card-serial">Số Serial:</label>
            <input type="text" id="deposit-card-serial" placeholder="Nhập mã serial..." required pattern="[a-zA-Z0-9]{10,18}" title="Serial từ 10 đến 18 ký tự">
          </div>

          <button type="submit" class="deposit-submit-btn btn-card" style="margin-top: 15px;">
            <i class="fas fa-check-circle"></i> Xác Nhận Nạp Thẻ Cào
          </button>
        </form>
      </div>
    `;
  }
};

window.switchProfileTab = function(tabName) {
  document.querySelectorAll('.profile-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.profile-tab-content').forEach(content => content.classList.remove('active'));
  
  if (tabName === 'overview') {
    document.getElementById('tab-profile-overview').classList.add('active');
    document.getElementById('profile-tab-content-overview').classList.add('active');
    window.toggleEditProfile(false);
  } else {
    document.getElementById('tab-profile-security').classList.add('active');
    document.getElementById('profile-tab-content-security').classList.add('active');
  }
};

window.toggleEditProfile = function(enable) {
  const infoGrid = document.getElementById('profile-info-grid-container');
  const editForm = document.getElementById('profile-edit-form');
  const actions = document.getElementById('profile-overview-actions');
  
  if (enable) {
    if (infoGrid) infoGrid.style.display = 'none';
    if (editForm) editForm.style.display = 'block';
    if (actions) actions.style.display = 'none';
  } else {
    if (infoGrid) infoGrid.style.display = 'block';
    if (editForm) editForm.style.display = 'none';
    if (actions) actions.style.display = 'flex';
  }
};

window.saveProfileChanges = function(event) {
  if (event) event.preventDefault();
  const fullname = document.getElementById('profile-edit-fullname').value.trim();
  const email = document.getElementById('profile-edit-email').value.trim();
  
  if (!fullname || !email) {
    umiaNotify.toast('Họ tên và email không được bỏ trống!', 'error');
    return;
  }
  
  const user = authManager.getCurrentUser();
  if (!user) return;
  
  user.fullname = fullname;
  user.email = email;
  
  authManager.updateUserInDB(user);
  
  umiaNotify.toast('Cập nhật thông tin thành công!', 'success');
  setTimeout(() => {
    window.location.reload();
  }, 1000);
};

window.changeUserPassword = function(event) {
  if (event) event.preventDefault();
  const oldPass = document.getElementById('profile-sec-old').value;
  const newPass = document.getElementById('profile-sec-new').value;
  const confirmPass = document.getElementById('profile-sec-confirm').value;
  
  if (newPass !== confirmPass) {
    umiaNotify.toast('Mật khẩu mới và xác nhận mật khẩu không khớp!', 'error');
    return;
  }
  
  const user = authManager.getCurrentUser();
  if (!user) return;
  
  if (user.password !== oldPass) {
    umiaNotify.toast('Mật khẩu hiện tại không chính xác!', 'error');
    return;
  }
  
  user.password = newPass;
  authManager.updateUserInDB(user);
  
  umiaNotify.toast('Đổi mật khẩu thành công!', 'success');
  document.getElementById('profile-security-form').reset();
  
  setTimeout(() => {
    window.location.reload();
  }, 1200);
};

window.getSteamUrl = function(gameName) {
  if (!gameName) return 'https://store.steampowered.com';
  
  const name = gameName.toLowerCase().trim();
  const steamMapping = {
    'cyberpunk 2077': 'https://store.steampowered.com/app/1091500/Cyberpunk_2077/',
    'elden ring': 'https://store.steampowered.com/app/1245620/ELDEN_RING/',
    'red dead redemption 2': 'https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/',
    'god of war: ragnarök': 'https://store.steampowered.com/app/2322010/God_of_War_Ragnarok/',
    'god of war ragnarok': 'https://store.steampowered.com/app/2322010/God_of_War_Ragnarok/',
    'hogwarts legacy': 'https://store.steampowered.com/app/990080/Hogwarts_Legacy/',
    'counter-strike 2': 'https://store.steampowered.com/app/730/CounterStrike_2/',
    'starfield': 'https://store.steampowered.com/app/1716740/Starfield/',
    'baldur\'s gate 3': 'https://store.steampowered.com/app/1086940/Baldurs_Gate_3/',
    'baldur s gate 3': 'https://store.steampowered.com/app/1086940/Baldurs_Gate_3/',
    'alan wake 2': 'https://store.steampowered.com/app/2901560/Alan_Wake_2/',
    'alan wake ii': 'https://store.steampowered.com/app/2901560/Alan_Wake_2/',
    'assassin\'s creed mirage': 'https://store.steampowered.com/app/2333900/Assassins_Creed_Mirage/',
    'assassin s creed mirage': 'https://store.steampowered.com/app/2333900/Assassins_Creed_Mirage/',
    'the witcher 3': 'https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/',
    'the witcher 3: wild hunt': 'https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/',
    'doom eternal': 'https://store.steampowered.com/app/782330/DOOM_Eternal/',
    'total war: warhammer 3': 'https://store.steampowered.com/app/1142710/Total_War_WARHAMMER_III/',
    'total war warhammer 3': 'https://store.steampowered.com/app/1142710/Total_War_WARHAMMER_III/',
    'fifa 24': 'https://store.steampowered.com/app/2195250/EA_SPORTS_FC_24/',
    'ea sports fc 24': 'https://store.steampowered.com/app/2195250/EA_SPORTS_FC_24/',
    'resident evil 4 remake': 'https://store.steampowered.com/app/2050650/Resident_Evil_4/',
    'resident evil 4': 'https://store.steampowered.com/app/2050650/Resident_Evil_4/',
    'death stranding 2': 'https://store.steampowered.com/app/2912440/DEATH_STRANDING_2_ON_THE_BEACH/'
  };
  
  let matchedUrl = steamMapping[name];
  if (!matchedUrl) {
    const simplifiedName = name.replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
    matchedUrl = steamMapping[simplifiedName];
  }
  
  return matchedUrl || 'https://store.steampowered.com';
};

window.getGameInfoByName = function(name) {
  const defaultInfo = { img: 'images/bg1.jpg', genre: 'Game PC' };
  if (typeof gamesData !== 'undefined') {
    const game = gamesData.find(g => g.name.toLowerCase() === name.toLowerCase());
    if (game) return { img: game.img, genre: game.genre };
  }
  const fallback = {
    'cyberpunk 2077': { img: 'images/Cyberpunk 2077.jpg', genre: 'RPG / Open World' },
    'elden ring': { img: 'images/Elden Ring.jpg', genre: 'Action RPG' },
    'red dead redemption 2': { img: 'images/Red Dead Redemption.jpg', genre: 'Adventure / Open World' },
    'god of war: ragnarök': { img: 'images/God of War.jpg', genre: 'Action / Adventure' },
    'hogwarts legacy': { img: 'images/Hogwarts Legacy.jpg', genre: 'RPG / Action' },
    'counter-strike 2': { img: 'images/Counter-Strike 2.jpg', genre: 'FPS / Tactical' },
    'starfield': { img: 'images/Starfield.jpg', genre: 'RPG / Space' },
    'baldur\'s gate 3': { img: 'images/Baldurs Gate 3.jpg', genre: 'RPG / Turn-Based' },
    'alan wake 2': { img: 'images/Alan Wake 2.jpg', genre: 'Survival Horror' },
    'assassin\'s creed mirage': { img: 'images/Assassins Creed Mirage.jpg', genre: 'Action / Stealth' },
    'the witcher 3': { img: 'images/The Witcher 3.jpg', genre: 'RPG / Adventure' }
  };
  return fallback[name.toLowerCase()] || defaultInfo;
};

window.copyGameKey = function(key, buttonElId) {
  navigator.clipboard.writeText(key).then(() => {
    const btn = document.getElementById(buttonElId);
    if (btn) {
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check" style="color:#00d97e;"></i>';
      btn.classList.add('copied');
      umiaNotify.toast('Đã sao chép game key vào clipboard!', 'success');
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('copied');
      }, 1500);
    }
  }).catch(err => {
    console.error('Lỗi khi sao chép key: ', err);
  });
};

window.simulateDownloadGame = function(gameName, buttonEl) {
  if (buttonEl.classList.contains('downloading')) return;
  
  if (buttonEl.classList.contains('ready-to-play')) {
    umiaNotify.toast(`Đang khởi động ${gameName} từ Umia Launcher... 🚀`, 'success');
    return;
  }

  buttonEl.classList.add('downloading');
  buttonEl.disabled = true;
  buttonEl.style.width = '120px'; // Khóa chiều rộng cố định để tránh lệch layout
  
  let percent = 0;
  const interval = setInterval(() => {
    percent += Math.floor(Math.random() * 20) + 10;
    if (percent >= 100) {
      percent = 100;
      clearInterval(interval);
      buttonEl.innerHTML = '<i class="fas fa-play"></i> Chơi Ngay';
      buttonEl.classList.remove('downloading');
      buttonEl.classList.add('ready-to-play');
      buttonEl.disabled = false;
      buttonEl.style.background = 'linear-gradient(135deg, #00d97e 0%, #00b368 100%)';
      buttonEl.style.color = '#000';
      buttonEl.style.fontWeight = '700';
      buttonEl.style.borderColor = '#00d97e';
      
      umiaNotify.toast(`Tải xuống ${gameName} hoàn tất! Sẵn sàng chiến game.`, 'success');
    } else {
      buttonEl.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${percent}%`;
    }
  }, 300);
};

window.filterHistoryList = function() {
  const query = document.getElementById('history-search-input').value.toLowerCase().trim();
  const cards = document.querySelectorAll('.history-game-card');
  let matchCount = 0;
  
  cards.forEach(card => {
    const name = card.getAttribute('data-gamename') || '';
    if (name.includes(query)) {
      card.style.display = 'flex';
      matchCount++;
    } else {
      card.style.display = 'none';
    }
  });

  const emptyMsg = document.getElementById('history-empty-search-msg');
  if (matchCount === 0) {
    if (!emptyMsg) {
      const container = document.getElementById('history-list-container');
      container.insertAdjacentHTML('beforeend', `
        <div id="history-empty-search-msg" style="text-align:center; padding:30px 10px; color:var(--text-muted);">
          <i class="fas fa-search-minus" style="font-size:2rem; margin-bottom:8px; display:block; color:rgba(255,255,255,0.1)"></i>
          Không tìm thấy game phù hợp với từ khóa tìm kiếm.
        </div>
      `);
    }
  } else {
    if (emptyMsg) emptyMsg.remove();
  }
};


// 6. Bơm CSS cho Dropdown Menu cá nhân
function injectUserDropdownStyles() {
  const styles = `
    .user-balance-display {
      display: flex; align-items: center; gap: 8px;
      background: var(--panel); border: 1px solid var(--border);
      padding: 8px 14px; border-radius: var(--radius-sm);
      font-size: 0.88rem; font-weight: 700; color: #fff; margin-right: 5px;
    }
    .user-profile-dropdown { position: relative; display: inline-block; }
    .profile-trigger-btn {
      display: flex; align-items: center; gap: 8px; padding: 8px 14px;
      background: var(--glass-bg); border: 1px solid var(--border);
      border-radius: var(--radius-sm); color: #fff; font-weight: 600; font-size: 0.88rem; cursor: pointer;
    }
    .profile-trigger-btn i.fa-user-circle { font-size: 1.2rem; color: var(--neon-blue); }
    .user-profile-dropdown .dropdown-menu-box {
      position: absolute; top: calc(100% + 8px); right: 0; width: 230px;
      background: var(--card); border: 1px solid var(--border);
      border-radius: var(--radius-md); box-shadow: 0 10px 30px rgba(0,0,0,0.6);
      padding: 8px 0; display: none; z-index: 10100;
    }
    .user-profile-dropdown.active .dropdown-menu-box { display: block; }
    .dropdown-user-header { padding: 8px 16px 12px; display: flex; flex-direction: column; gap: 2px; }
    .dropdown-user-header strong { font-size: 0.92rem; color: #fff; }
    .dropdown-user-header small { font-size: 0.75rem; color: var(--text-muted); text-transform: none; }
    .dropdown-menu-box a {
      display: flex; align-items: center; gap: 10px; padding: 10px 16px;
      font-size: 0.85rem; color: var(--text-muted); transition: all var(--transition); text-decoration: none;
    }
    .dropdown-menu-box a i { width: 16px; color: var(--neon-blue); text-align: center; }
    .dropdown-menu-box a:hover { background: rgba(0,174,255,0.08); color: var(--neon-blue); }
    .dropdown-menu-box a.logout-link:hover { background: rgba(255,77,109,0.1); color: var(--accent); }
    .dropdown-menu-box a.logout-link:hover i { color: var(--accent); }
    .auth-modal-info-view p { font-size: 0.95rem; margin-bottom: 12px; color: var(--text-primary); }
    .auth-history-scroll::-webkit-scrollbar { width: 4px; }
    .auth-history-scroll::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }

    .balance-infinity {
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
      color: var(--neon-cyan);
    }
    .balance-infinity .fa-infinity {
      font-size: 1.25rem;
    }

    /* Định dạng giao diện Admin (Admin Styles) */
    .admin-tab-btn {
      background: transparent;
      border: 1px solid var(--border);
      padding: 8px 16px;
      color: var(--text-muted);
      border-radius: 6px;
      cursor: pointer;
      font-family: inherit;
      font-size: 0.9rem;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .admin-tab-btn.active {
      background: var(--neon-blue);
      color: #000;
      border-color: var(--neon-blue);
      font-weight: 700;
      box-shadow: 0 0 10px rgba(0, 174, 255, 0.4);
    }
    .admin-tab-btn:hover {
      background: rgba(0, 174, 255, 0.1);
      color: var(--neon-blue);
    }
    .admin-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
    }
    .admin-table th {
      color: var(--neon-blue);
      font-weight: 700;
      padding: 10px;
      border-bottom: 2px solid var(--border);
      text-align: left;
    }
    .admin-table td {
      padding: 12px 10px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      color: #fff;
    }

    /* --- Định dạng Nâng cấp Giao diện Nạp tiền --- */
    .deposit-container {
      margin-top: 15px;
    }
    .deposit-layout {
      display: flex;
      flex-direction: row;
      gap: 20px;
    }
    @media (max-width: 768px) {
      .deposit-layout {
        flex-direction: column;
      }
    }
    .deposit-column {
      flex: 1;
      min-width: 280px;
    }
    .deposit-section-title {
      font-size: 0.82rem;
      font-weight: 700;
      color: var(--neon-blue);
      text-transform: uppercase;
      letter-spacing: 0.8px;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .deposit-methods-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 20px;
    }
    .deposit-method-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 12px 8px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border);
      border-radius: 10px;
      cursor: pointer;
      transition: all var(--transition);
      gap: 8px;
      position: relative;
      overflow: hidden;
    }
    .deposit-method-card::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(0, 174, 255, 0.1) 0%, transparent 100%);
      opacity: 0;
      transition: all 0.3s;
    }
    .deposit-method-card:hover {
      border-color: var(--neon-blue);
      background: rgba(0, 174, 255, 0.04);
      transform: translateY(-2px);
    }
    .deposit-method-card:hover::after {
      opacity: 1;
    }
    .deposit-method-card.active {
      border-color: var(--neon-cyan);
      background: rgba(0, 212, 255, 0.08);
      box-shadow: 0 0 12px rgba(0, 212, 255, 0.25);
    }
    .deposit-method-card.active span {
      color: #fff;
      font-weight: 700;
    }
    .deposit-method-card.active i {
      text-shadow: 0 0 8px currentColor;
    }
    .deposit-method-card span {
      font-size: 0.78rem;
      color: var(--text-muted);
      transition: color 0.3s;
    }
    .deposit-method-logo {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .deposit-amount-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }
    .deposit-amount-btn {
      padding: 10px 5px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border);
      border-radius: 6px;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--text-muted);
      cursor: pointer;
      transition: all 0.3s;
      text-align: center;
    }
    .deposit-amount-btn:hover {
      border-color: var(--neon-blue);
      color: #fff;
      background: rgba(0, 174, 255, 0.04);
    }
    .deposit-amount-btn.active {
      border-color: var(--neon-cyan);
      background: rgba(0, 212, 255, 0.08);
      color: #fff;
      font-weight: 700;
      box-shadow: 0 0 10px rgba(0, 212, 255, 0.15);
    }
    .deposit-custom-amount-wrapper {
      position: relative;
      margin-bottom: 10px;
    }
    .deposit-custom-amount-wrapper input {
      width: 100%;
      padding: 11px 36px 11px 12px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: #fff;
      font-size: 0.88rem;
      outline: none;
      transition: all 0.3s;
      font-weight: 600;
    }
    .deposit-custom-amount-wrapper input:focus {
      border-color: var(--neon-blue);
      box-shadow: 0 0 8px rgba(0, 174, 255, 0.25);
    }
    .deposit-custom-amount-wrapper span {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      font-size: 0.82rem;
      font-weight: 600;
    }
    .deposit-details-box {
      background: rgba(13, 20, 35, 0.5);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
    }
    .deposit-qr-container {
      background: #fff;
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 12px;
      position: relative;
      width: 170px;
      height: 170px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.5);
    }
    .deposit-qr-container img {
      width: 100%;
      height: 100%;
      display: block;
    }
    .deposit-qr-loader {
      position: absolute;
      inset: 0;
      background: rgba(27, 40, 56, 0.95);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      border-radius: 8px;
      color: var(--neon-blue);
      font-size: 0.75rem;
    }
    .deposit-qr-loader i {
      font-size: 1.5rem;
    }
    .deposit-info-rows {
      width: 100%;
      margin-bottom: 15px;
    }
    .deposit-info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      font-size: 0.82rem;
    }
    .deposit-info-row:last-child {
      border-bottom: none;
    }
    .deposit-info-label {
      color: var(--text-muted);
    }
    .deposit-info-val-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .deposit-info-val {
      font-weight: 700;
      color: #fff;
    }
    .deposit-copy-btn {
      background: rgba(0, 174, 255, 0.12);
      border: 1px solid rgba(0, 174, 255, 0.3);
      border-radius: 4px;
      color: var(--neon-blue);
      font-size: 0.68rem;
      padding: 2px 6px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .deposit-copy-btn:hover {
      background: var(--neon-blue);
      color: #000;
      border-color: var(--neon-blue);
    }
    .deposit-copy-btn.copied {
      background: rgba(0, 217, 126, 0.15);
      border-color: rgba(0, 217, 126, 0.4);
      color: #00d97e;
    }
    .deposit-timer-alert {
      display: flex;
      align-items: center;
      gap: 6px;
      color: #ffb100;
      font-size: 0.78rem;
      font-weight: 600;
      margin-bottom: 15px;
    }
    .deposit-status-waiting {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-muted);
      font-size: 0.78rem;
      margin-bottom: 15px;
    }
    .deposit-status-waiting i {
      color: var(--neon-cyan);
    }
    .deposit-submit-btn {
      width: 100%;
      padding: 12px;
      font-weight: 700;
      font-family: inherit;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 0.9rem;
      transition: all 0.3s;
    }
    .deposit-submit-btn.btn-qr {
      background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
      color: #000;
    }
    .deposit-submit-btn.btn-qr:hover {
      box-shadow: 0 0 15px rgba(0, 242, 254, 0.4);
      transform: translateY(-1px);
    }
    /* Thẻ cào form styles */
    .deposit-card-logo-grid {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
      width: 100%;
    }
    .deposit-card-logo-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      cursor: pointer;
      background: rgba(255,255,255,0.01);
      transition: all 0.3s;
    }
    .deposit-card-logo-item:hover {
      border-color: var(--neon-blue);
      background: rgba(0,174,255,0.04);
    }
    .deposit-card-logo-item.active {
      border-color: var(--neon-cyan);
      background: rgba(0,212,255,0.08);
      box-shadow: 0 0 8px rgba(0,212,255,0.15);
    }
    .deposit-card-logo-item .carrier-name {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .carrier-viettel { color: #ee0000; }
    .carrier-mobi { color: #007cc3; }
    .carrier-vina { color: #00aeef; }
    
    .deposit-card-form {
      width: 100%;
      text-align: left;
    }
    .deposit-card-form-title {
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-bottom: 6px;
      font-weight: 600;
    }
    .deposit-form-group {
      margin-bottom: 12px;
    }
    .deposit-form-group label {
      display: block;
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-bottom: 5px;
      font-weight: 600;
    }
    .deposit-form-group input {
      width: 100%;
      padding: 10px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: #fff;
      font-size: 0.82rem;
      outline: none;
      transition: all 0.3s;
    }
    .deposit-form-group input:focus {
      border-color: var(--neon-blue);
    }
    .deposit-submit-btn.btn-card {
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      color: #333;
    }
    .deposit-submit-btn.btn-card:hover {
      box-shadow: 0 0 15px rgba(255,255,255,0.2);
    }
    /* Dynamic verify overlay */
    .deposit-verify-overlay {
      position: absolute;
      inset: 0;
      background: rgba(11, 18, 32, 0.95);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 15px;
      color: #fff;
      z-index: 10;
    }

    /* --- Purchase History Interface Upgrade Styles --- */
    .history-stats-banner {
      display: flex;
      justify-content: space-between;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px 18px;
      margin-bottom: 15px;
    }
    .history-stat-box {
      display: flex;
      flex-direction: column;
      gap: 4px;
      align-items: center;
    }
    .history-stat-box .stat-label {
      font-size: 0.72rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: 600;
    }
    .history-stat-box .stat-value {
      font-size: 0.95rem;
      font-weight: 700;
    }
    .history-stat-box .text-cyan {
      color: var(--neon-cyan);
    }
    .history-stat-box .text-purple {
      color: var(--purple-light);
    }
    .history-search-wrapper {
      position: relative;
      margin-bottom: 15px;
    }
    .history-search-wrapper input {
      width: 100%;
      padding: 10px 12px 10px 38px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: #fff;
      font-size: 0.85rem;
      outline: none;
      transition: all 0.3s;
    }
    .history-search-wrapper input:focus {
      border-color: var(--neon-blue);
      box-shadow: 0 0 8px rgba(0, 174, 255, 0.25);
    }
    .history-search-wrapper .search-icon {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%), translateY(1px);
      color: var(--text-muted);
      font-size: 0.85rem;
    }
    .history-game-card {
      display: flex;
      align-items: center;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 12px;
      gap: 15px;
      transition: all 0.3s;
    }
    .history-game-card:hover {
      transform: translateY(-1px);
      border-color: rgba(0, 174, 255, 0.35);
      background: rgba(0, 174, 255, 0.02);
    }
    .history-card-img-wrap {
      width: 75px;
      height: 95px;
      border-radius: 6px;
      overflow: hidden;
      flex-shrink: 0;
      border: 1px solid rgba(255, 255, 255, 0.05);
    }
    .history-card-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .history-card-details {
      flex-grow: 1;
      text-align: left;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .history-game-title {
      font-size: 0.92rem;
      font-weight: 700;
      color: var(--neon-cyan);
    }
    .history-game-genre {
      font-size: 0.72rem;
      color: var(--text-muted);
    }
    .history-game-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 12px;
      margin-top: 6px;
      font-size: 0.72rem;
      color: var(--text-muted);
    }
    .history-game-meta span {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .history-game-meta span i {
      color: var(--neon-blue);
    }
    .history-card-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
      flex-shrink: 0;
      min-width: 170px;
    }
    .history-key-container {
      display: flex;
      flex-direction: column;
      gap: 4px;
      width: 100%;
      text-align: right;
    }
    .history-key-container .key-label {
      font-size: 0.68rem;
      color: var(--text-muted);
    }
    .key-box-wrap {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--panel);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 4px;
      padding: 4px 8px;
      font-family: monospace;
      font-size: 0.75rem;
      justify-content: space-between;
      width: 100%;
    }
    .key-box {
      color: #fff;
      letter-spacing: 0.5px;
    }
    .key-copy-btn {
      background: transparent;
      border: none;
      color: var(--neon-blue);
      cursor: pointer;
      font-size: 0.75rem;
      padding: 2px;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .key-copy-btn:hover {
      color: var(--neon-cyan);
      transform: scale(1.1);
    }
    .history-play-btn {
      padding: 6px 14px;
      background: rgba(0, 174, 255, 0.1);
      border: 1px solid rgba(0, 174, 255, 0.3);
      border-radius: 6px;
      color: var(--neon-blue);
      font-size: 0.75rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .history-play-btn:hover {
      background: var(--neon-blue);
      color: #000;
      border-color: var(--neon-blue);
      box-shadow: 0 0 10px rgba(0, 174, 255, 0.3);
    }
    .history-play-btn.downloading {
      background: rgba(255, 255, 255, 0.05) !important;
      border-color: var(--border) !important;
      color: #fff !important;
      cursor: not-allowed;
    }
    @media (max-width: 576px) {
      .history-game-card {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }
      .history-card-actions {
        width: 100%;
        align-items: flex-start;
      }
      .history-key-container {
        text-align: left;
      }
      .key-box-wrap {
        justify-content: flex-start;
      }
    }

    /* --- Account Profile Interface Upgrade Styles --- */
    .profile-tabs-wrapper {
      margin-top: 5px;
    }
    .profile-tabs-header {
      display: flex;
      gap: 10px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 8px;
      margin-bottom: 15px;
    }
    .profile-tab-btn {
      background: transparent;
      border: none;
      padding: 8px 12px;
      color: var(--text-muted);
      cursor: pointer;
      font-size: 0.85rem;
      font-weight: 600;
      border-bottom: 2px solid transparent;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 6px;
      font-family: inherit;
    }
    .profile-tab-btn:hover {
      color: var(--neon-blue);
    }
    .profile-tab-btn.active {
      color: var(--neon-blue);
      border-color: var(--neon-blue);
      font-weight: 700;
    }
    .profile-tab-content {
      display: none;
    }
    .profile-tab-content.active {
      display: block;
    }
    .profile-header-card {
      display: flex;
      align-items: center;
      gap: 15px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 18px;
      margin-bottom: 15px;
    }
    .profile-avatar-circle {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--neon-blue) 0%, var(--purple) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.45rem;
      font-weight: 800;
      text-shadow: 0 1px 3px rgba(0,0,0,0.3);
      box-shadow: 0 0 12px rgba(0,174,255,0.35);
    }
    .profile-header-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      text-align: left;
    }
    .profile-header-name {
      font-size: 1rem;
      font-weight: 700;
      color: #fff;
    }
    .profile-header-username {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    .profile-info-grid {
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: rgba(13, 20, 35, 0.4);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px 15px;
      text-align: left;
    }
    .profile-info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      font-size: 0.82rem;
    }
    .profile-info-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .profile-info-item .info-label {
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .profile-info-item .info-label i {
      color: var(--neon-blue);
      width: 14px;
      text-align: center;
    }
    .profile-info-item .info-value {
      font-weight: 600;
      color: #fff;
    }
    .profile-info-item .font-bold {
      font-weight: 700;
    }
    .profile-info-item .text-cyan {
      color: var(--neon-cyan);
    }
    .profile-form-group {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 12px;
      text-align: left;
    }
    .profile-form-group label {
      font-size: 0.76rem;
      color: var(--text-muted);
      font-weight: 600;
    }
    .profile-form-group input {
      width: 100%;
      padding: 9px 12px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: #fff;
      font-size: 0.82rem;
      outline: none;
      transition: all 0.3s;
    }
    .profile-form-group input:focus {
      border-color: var(--neon-blue);
      box-shadow: 0 0 8px rgba(0, 174, 255, 0.2);
    }
    .profile-action-btn {
      padding: 9px 15px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.82rem;
      font-weight: 700;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.3s;
      font-family: inherit;
    }
    .profile-action-btn.btn-edit {
      background: rgba(0, 174, 255, 0.1);
      border: 1px solid rgba(0, 174, 255, 0.3);
      color: var(--neon-blue);
    }
    .profile-action-btn.btn-edit:hover {
      background: var(--neon-blue);
      color: #000;
      border-color: var(--neon-blue);
      box-shadow: 0 0 10px rgba(0,174,255,0.25);
    }
    .profile-action-btn.btn-save {
      background: linear-gradient(135deg, #00d97e 0%, #00b368 100%);
      color: #000;
    }
    .profile-action-btn.btn-save:hover {
      box-shadow: 0 0 10px rgba(0,217,126,0.25);
    }
    .profile-action-btn.btn-cancel {
      background: rgba(255, 77, 109, 0.1);
      border: 1px solid rgba(255, 77, 109, 0.3);
      color: var(--accent);
    }
    .profile-action-btn.btn-cancel:hover {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    .profile-edit-actions {
      display: flex;
      gap: 10px;
      margin-top: 15px;
    }
    .profile-logout-btn {
      background: transparent;
      border: 1px solid rgba(255, 77, 109, 0.3);
      color: var(--accent);
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .profile-logout-btn:hover {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    
    }

    /* --- Admin Dashboard Interface Upgrade Styles --- */
    .admin-stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 25px;
    }
    .admin-stat-card {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--border);
      padding: 18px 15px;
      border-radius: 10px;
      text-align: center;
      transition: all 0.3s;
    }
    .admin-stat-card:hover {
      transform: translateY(-2px);
      border-color: var(--neon-blue);
      background: rgba(0,174,255,0.03);
      box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
    .admin-stat-card i {
      font-size: 1.8rem;
      margin-bottom: 8px;
    }
    .admin-stat-card i.icon-color-blue {
      color: var(--neon-blue);
    }
    .admin-stat-card i.icon-color-green {
      color: #00d97e;
    }
    .admin-stat-card i.icon-color-purple {
      color: #b624ff;
    }
    .admin-stat-card i.icon-color-gold {
      color: #ffd700;
    }
    .admin-stat-card .stat-label {
      font-size: 0.76rem;
      color: var(--text-muted);
      text-transform: uppercase;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    .admin-stat-card .stat-val {
      font-size: 1.6rem;
      font-weight: 800;
      color: #fff;
      margin-top: 5px;
    }
    .admin-stat-card .text-green {
      color: #00d97e;
    }
    .admin-stat-card .text-gold {
      color: #ffd700;
    }
    .admin-metrics-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      margin-top: 10px;
    }
    .admin-metric-item {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.04);
      padding-bottom: 8px;
      font-size: 0.82rem;
    }
    .admin-metric-item:last-child {
      border-bottom: none;
    }
    .admin-metric-item .metric-label {
      color: var(--text-muted);
    }
    .admin-metric-item .metric-value {
      color: #fff;
      font-weight: 700;
    }
    .admin-metric-item .text-cyan {
      color: var(--neon-cyan);
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #00d97e;
      display: inline-block;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(0, 217, 126, 0.7);
      }
      70% {
        transform: scale(1);
        box-shadow: 0 0 0 6px rgba(0, 217, 126, 0);
      }
      100% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(0, 217, 126, 0);
      }
    }
    .admin-search-wrapper {
      position: relative;
      width: 220px;
    }
    .admin-search-wrapper input {
      width: 100%;
      padding: 8px 10px 8px 32px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: #fff;
      font-size: 0.8rem;
      outline: none;
      transition: all 0.3s;
    }
    .admin-search-wrapper input:focus {
      border-color: var(--neon-blue);
      box-shadow: 0 0 8px rgba(0, 174, 255, 0.2);
    }
    .admin-search-wrapper .search-icon {
      position: absolute;
      left: 11px;
      top: 50%;
      transform: translateY(-50%), translateY(1px);
      color: var(--text-muted);
      font-size: 0.8rem;
    }
    .admin-table tr:hover {
      background: rgba(0, 174, 255, 0.02);
    }
    .admin-system-card {
      background: rgba(255,255,255,0.02);
      border: 1px solid var(--border);
      padding: 22px;
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: all 0.3s;
      text-align: left;
    }
    .admin-system-card:hover {
      border-color: var(--neon-blue);
      background: rgba(0, 174, 255, 0.03);
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
    .admin-system-card i {
      font-size: 2rem;
      margin-bottom: 8px;
    }
    .admin-system-card i.text-purple {
      color: #b624ff;
    }
    .admin-system-card i.text-cyan {
      color: var(--neon-cyan);
    }
    .admin-system-card h4 {
      font-size: 0.95rem;
      font-weight: 700;
      color: #fff;
      margin-top: 5px;
    }
    .admin-system-card p {
      font-size: 0.8rem;
      color: var(--text-muted);
      line-height: 1.5;
      margin-bottom: 12px;
    }
    .system-btn {
      padding: 8px 16px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 0.8rem;
      cursor: pointer;
      border: 1px solid transparent;
      transition: all 0.3s;
      font-family: inherit;
      width: fit-content;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .system-btn.btn-danger {
      background: rgba(255, 77, 109, 0.1);
      border-color: rgba(255, 77, 109, 0.3);
      color: var(--accent);
    }
    .system-btn.btn-danger:hover {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    .system-btn.btn-primary {
      background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
      color: #000;
    }
    .system-btn.btn-primary:hover {
      box-shadow: 0 0 10px rgba(0,242,254,0.3);
    }
    
    @media (max-width: 576px) {
      .admin-search-wrapper {
        width: 100%;
      }
    }
  `;
  if (!document.getElementById('auth-injected-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'auth-injected-styles';
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }
}

// 7. Bơm CSS cho Hệ thống thông tin thông báo cao cấp (Toast, Alert Box)
function injectCustomNotifyStyles() {
  const styles = `
    #umia-toast-container {
      position: fixed; top: 100px; right: 24px; z-index: 30000;
      display: flex; flex-direction: column; gap: 12px; pointer-events: none;
    }
    .umia-toast-item {
      display: flex; align-items: center; gap: 12px; padding: 14px 20px;
      background: rgba(13, 18, 30, 0.85); backdrop-filter: blur(10px);
      border-left: 4px solid var(--neon-blue); border-radius: 4px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.4); color: #fff; font-size: 0.9rem;
      min-width: 280px; transform: translateX(120%); transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    .umia-toast-item.show { transform: translateX(0); }
    .umia-toast-item.success { border-left-color: #00d97e; }
    .umia-toast-item.error { border-left-color: var(--accent); }
    .umia-toast-item.warning { border-left-color: #ffb100; }
    .toast-icon { font-size: 1.1rem; }
    .umia-toast-item.success .toast-icon { color: #00d97e; }
    .umia-toast-item.error .toast-icon { color: var(--accent); }
    .umia-toast-item.warning .toast-icon { color: #ffb100; }

    .notify-box { max-width: 420px !important; border: 1px solid var(--border) !important; padding: 24px !important; }
    .notify-header { font-size: 1.2rem; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; font-family: var(--font-brand), sans-serif; }
    .text-neon-blue { color: var(--neon-blue); text-shadow: 0 0 10px rgba(0,174,255,0.3); }
    .text-neon-cyan { color: var(--neon-cyan); text-shadow: 0 0 10px rgba(0,242,254,0.3); }
    .notify-body { font-size: 0.95rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 20px; }
    .notify-footer { display: flex; justify-content: flex-end; }
    
    .animated-zoom { animation: umiaZoomIn 0.25s ease-out forwards; }
    @keyframes umiaZoomIn {
      from { opacity: 0; transform: scale(0.85); }
      to { opacity: 1; transform: scale(1); }
    }
  `;
  if (!document.getElementById('notify-injected-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'notify-injected-styles';
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
  }
}

/* ==========================================================================
   HỆ THỐNG GIAO DIỆN & TIỆN ÍCH DÀNH RIÊNG CHO ADMIN (ADMIN CORE SYSTEMS)
   ========================================================================== */

function showAdminLoginSuccessOverlay(onComplete) {
  // Inject CSS if not already there
  const styleId = 'admin-overlay-styles';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      .admin-login-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: radial-gradient(circle at center, rgba(8, 12, 24, 0.99) 0%, rgba(3, 4, 8, 1) 100%);
        backdrop-filter: blur(25px);
        z-index: 999999;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.8s ease;
        color: #fff;
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        text-align: center;
        padding: 20px;
      }
      .admin-login-overlay.show {
        opacity: 1;
      }
      .admin-welcome-content {
        position: relative;
        width: 100%;
        max-width: 800px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 350px;
        transition: opacity 0.5s ease;
      }
      .admin-welcome-text-1 {
        position: absolute;
        font-size: 3.8rem;
        font-weight: 800;
        letter-spacing: 2px;
        background: linear-gradient(45deg, #00f2fe, #4facfe);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        opacity: 0;
        transform: scale(0.9);
        transition: all 0.8s cubic-bezier(0.19, 1, 0.22, 1);
        text-align: center;
      }
      .admin-welcome-text-1.animate-show {
        opacity: 1;
        transform: scale(1);
      }
      .admin-welcome-text-1.animate-hide {
        opacity: 0;
        transform: scale(1.1);
      }
      .admin-welcome-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(0, 242, 254, 0.08);
        border: 1px solid rgba(0, 242, 254, 0.25);
        padding: 8px 20px;
        border-radius: 50px;
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 3px;
        color: #00f2fe;
        text-shadow: 0 0 10px rgba(0, 242, 254, 0.5);
        box-shadow: 0 0 15px rgba(0, 242, 254, 0.12);
        margin-bottom: 24px;
        opacity: 0;
        transform: translateY(15px);
        transition: all 0.8s cubic-bezier(0.19, 1, 0.22, 1);
      }
      .admin-welcome-badge.animate-show {
        opacity: 1;
        transform: translateY(0);
      }
      .admin-welcome-badge i {
        font-size: 0.85rem;
        animation: adminPulseShield 2s infinite ease-in-out;
      }
      @keyframes adminPulseShield {
        0%, 100% { opacity: 0.7; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.15); }
      }
      .admin-welcome-text-2 {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        margin-bottom: 40px;
        opacity: 0;
        transform: translateY(30px);
        transition: all 1s cubic-bezier(0.19, 1, 0.22, 1);
        text-align: center;
      }
      .admin-welcome-text-2.animate-show {
        opacity: 1;
        transform: translateY(0);
      }
      .admin-welcome-text-2 .sub-text {
        font-size: 1.25rem;
        font-weight: 300;
        color: rgba(255, 255, 255, 0.6);
        letter-spacing: 2px;
        text-transform: uppercase;
      }
      .admin-welcome-text-2 .main-title {
        font-size: 3.2rem;
        font-weight: 900;
        letter-spacing: 5px;
        background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        text-shadow: 0 0 30px rgba(0, 242, 254, 0.45);
        animation: adminPulseGlow 3s infinite ease-in-out;
        text-transform: uppercase;
        position: relative;
        padding-bottom: 12px;
      }
      .admin-welcome-text-2 .main-title::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 10%;
        width: 80%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #00f2fe, #4facfe, transparent);
        box-shadow: 0 0 10px rgba(0, 242, 254, 0.8);
      }
      @keyframes adminPulseGlow {
        0%, 100% { filter: drop-shadow(0 0 10px rgba(0, 242, 254, 0.35)); transform: scale(1); }
        50% { filter: drop-shadow(0 0 25px rgba(0, 242, 254, 0.75)); transform: scale(1.02); }
      }
      .admin-login-btn {
        position: relative;
        background: rgba(0, 242, 254, 0.05);
        border: 2px solid #00f2fe;
        padding: 16px 52px;
        font-size: 1.15rem;
        font-weight: 800;
        color: #00f2fe;
        border-radius: 50px;
        cursor: pointer;
        letter-spacing: 2px;
        text-transform: uppercase;
        text-shadow: 0 0 8px rgba(0, 242, 254, 0.6);
        box-shadow: 0 0 20px rgba(0, 242, 254, 0.25), inset 0 0 15px rgba(0, 242, 254, 0.1);
        overflow: hidden;
        opacity: 0;
        transform: scale(0.9);
        transition: all 0.6s cubic-bezier(0.19, 1, 0.22, 1), background-color 0.3s, color 0.3s, box-shadow 0.3s, transform 0.2s;
        pointer-events: none;
      }
      .admin-login-btn.animate-show {
        opacity: 1;
        transform: scale(1);
        pointer-events: auto;
      }
      .admin-login-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -150%;
        width: 50%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(0, 242, 254, 0.45), transparent);
        transform: skewX(-25deg);
        transition: none;
      }
      .admin-login-btn:hover::before {
        left: 150%;
        transition: all 0.8s ease-in-out;
      }
      .admin-login-btn:hover {
        background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
        color: #030408;
        text-shadow: none;
        box-shadow: 0 0 40px rgba(0, 242, 254, 0.75), 0 0 15px rgba(0, 242, 254, 0.4);
        transform: scale(1.05);
      }
      .admin-login-btn:active {
        transform: scale(0.97);
      }
      .admin-welcome-final {
        position: absolute;
        font-size: 5.5rem;
        font-weight: 900;
        letter-spacing: 12px;
        background: linear-gradient(to right, #ff1e27, #ff0055, #ff1e27);
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: adminGlowTextRed 3s linear infinite;
        opacity: 0;
        transform: scale(0.9);
        transition: opacity 1.8s ease-out, transform 1.8s cubic-bezier(0.19, 1, 0.22, 1);
        pointer-events: none;
      }
      .admin-welcome-final.animate-show {
        opacity: 1;
        transform: scale(1);
      }
      @keyframes adminGlowTextRed {
        0% { background-position: 0% 50%; text-shadow: 0 0 20px rgba(255, 30, 39, 0.4); }
        50% { background-position: 100% 50%; text-shadow: 0 0 40px rgba(255, 30, 39, 0.7); }
        100% { background-position: 0% 50%; text-shadow: 0 0 20px rgba(255, 30, 39, 0.4); }
      }

      /* Admin Verification Popup Styles */
      .admin-notice-popup {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.85);
        width: 440px;
        background: rgba(8, 8, 12, 0.98);
        border: 2px solid #00f2fe;
        box-shadow: 0 0 25px rgba(0, 242, 254, 0.35);
        border-radius: 12px;
        padding: 24px;
        font-family: system-ui, -apple-system, sans-serif;
        color: #fff;
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.19, 1, 0.22, 1);
        z-index: 1000000;
        pointer-events: none;
        display: flex;
        flex-direction: column;
        gap: 15px;
        text-align: left;
      }
      .admin-notice-popup.show {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
      }
      .admin-notice-popup.morph-red {
        border-color: #ff1e27;
        box-shadow: 0 0 35px rgba(255, 30, 39, 0.55);
        animation: adminNoticeFlickerRed 0.6s ease-out;
      }
      @keyframes adminNoticeFlickerRed {
        0% { border-color: #00f2fe; box-shadow: 0 0 25px rgba(0, 242, 254, 0.35); opacity: 0.8; }
        50% { border-color: #ff1e27; box-shadow: 0 0 10px rgba(255, 30, 39, 0.15); opacity: 0.5; }
        100% { border-color: #ff1e27; box-shadow: 0 0 35px rgba(255, 30, 39, 0.55); opacity: 1; }
      }
      .admin-notice-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 2px;
        color: #00f2fe;
        transition: color 0.5s;
      }
      .admin-notice-popup.morph-red .admin-notice-header {
        color: #ff1e27;
      }
      .admin-notice-status {
        font-size: 1.15rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: #fff;
        transition: color 0.5s, text-shadow 0.5s;
      }
      .admin-notice-popup.morph-red .admin-notice-status {
        color: #ff3344;
        text-shadow: 0 0 10px rgba(255, 30, 39, 0.4);
      }
      .admin-notice-progress {
        width: 100%;
        height: 4px;
        background: rgba(255, 255, 255, 0.08);
        border-radius: 2px;
        overflow: hidden;
      }
      .admin-notice-progress-bar {
        width: 0%;
        height: 100%;
        background: #00f2fe;
        border-radius: 2px;
        transition: width 1.2s cubic-bezier(0.1, 0.8, 0.25, 1), background-color 0.5s;
      }
      .admin-notice-popup.morph-red .admin-notice-progress-bar {
        background: #ff1e27;
      }
    `;
    document.head.appendChild(style);
  }

  // Create overlay HTML
  const overlay = document.createElement('div');
  overlay.className = 'admin-login-overlay';
  overlay.innerHTML = `
    <div class="admin-welcome-content" id="admin-welcome-content">
      <div class="admin-welcome-text-1" id="welcome-text-1">CHÀO MỪNG CHỦ NHÂN</div>
      <div class="admin-welcome-badge" id="welcome-badge">
        <i class="fas fa-shield-alt"></i> SYSTEM ADMINISTRATOR
      </div>
      <div class="admin-welcome-text-2" id="welcome-text-2">
        <span class="sub-text">Hiện tại, Chủ Nhân đang sở hữu</span>
        <span class="main-title">quyền quản trị tối cao</span>
      </div>
      <button class="admin-login-btn" id="welcome-btn">Tiến hành đăng nhập</button>
    </div>
    
    <div class="admin-notice-popup" id="admin-notice-popup" style="width: 480px; max-width: 95%; height: auto;">
      <div class="admin-notice-header" id="notice-header">
        <i class="fas fa-server"></i> HỆ THỐNG XÁC THỰC BẢO MẬT
      </div>
      <div class="admin-notice-status" id="notice-status">ĐANG TẢI PHÂN HỆ QUẢN TRỊ...</div>
      
      <!-- Terminal Console Logs -->
      <div id="admin-cyber-console-logs" style="
        background: rgba(0,0,0,0.9);
        border: 1px solid rgba(0, 242, 254, 0.2);
        border-radius: 6px;
        padding: 12px;
        height: 110px;
        font-size: 0.72rem;
        font-family: monospace;
        text-align: left;
        color: #00ff66;
        margin-top: 10px;
        margin-bottom: 10px;
        overflow: hidden;
        line-height: 1.4;
      ">
        <div>&gt; System authentication initialized...</div>
      </div>

      <div class="admin-notice-progress">
        <div class="admin-notice-progress-bar" id="notice-progress-bar" style="transition: width 0.1s linear;"></div>
      </div>
      
      <div style="display: flex; justify-content: space-between; font-size: 0.65rem; color: rgba(255,255,255,0.4); margin-top: 4px; font-family: monospace;">
        <span id="admin-notice-pct-text">0%</span>
        <span>SECURITY LEVEL: MAXIMUM</span>
      </div>
    </div>

    <div class="admin-welcome-final" id="admin-welcome-final">WELCOME</div>
  `;
  document.body.appendChild(overlay);

  // Trigger animations
  setTimeout(() => {
    overlay.classList.add('show');
  }, 100);

  // 1. Show "Chào mừng Chủ Nhân"
  setTimeout(() => {
    document.getElementById('welcome-text-1').classList.add('animate-show');
  }, 600);

  // 2. Hide "Chào mừng Chủ Nhân"
  setTimeout(() => {
    const text1 = document.getElementById('welcome-text-1');
    text1.classList.remove('animate-show');
    text1.classList.add('animate-hide');
  }, 3000);

  // 3. Show "Hiện tại, Chủ Nhân đang sở hữu quyền quản trị tối cao." and the badge
  setTimeout(() => {
    const badge = document.getElementById('welcome-badge');
    const text2 = document.getElementById('welcome-text-2');
    if (badge) badge.classList.add('animate-show');
    if (text2) text2.classList.add('animate-show');
  }, 3800);

  // 4. Show button "Tiến hành đăng nhập"
  setTimeout(() => {
    const btn = document.getElementById('welcome-btn');
    if (btn) btn.classList.add('animate-show');
  }, 5200);

  // Button click logic
  const loginBtn = overlay.querySelector('.admin-login-btn');
  loginBtn.addEventListener('click', () => {
    // Hide content
    const badge = document.getElementById('welcome-badge');
    const text2 = document.getElementById('welcome-text-2');
    const btn = document.getElementById('welcome-btn');
    if (badge) {
      badge.style.opacity = '0';
      badge.style.transform = 'translateY(-15px)';
    }
    if (text2) {
      text2.style.opacity = '0';
      text2.style.transform = 'translateY(-20px)';
    }
    if (btn) {
      btn.style.opacity = '0';
      btn.style.transform = 'scale(0.9)';
    }
    
    // Wait 450ms then display the notification popup
    setTimeout(() => {
      const notice = document.getElementById('admin-notice-popup');
      const progressBar = document.getElementById('notice-progress-bar');
      const statusText = document.getElementById('notice-status');
      const pctText = document.getElementById('admin-notice-pct-text');
      const consoleEl = document.getElementById('admin-cyber-console-logs');
      
      notice.classList.add('show');
      
      const logSteps = [
        { pct: 0, text: 'ĐANG KẾT NỐI...', log: '&gt; Connecting to Umia Secure Node [IP: 192.168.8.88]...' },
        { pct: 15, text: 'THIẾT LẬP BẢO MẬT...', log: '&gt; Establishing SSL Handshake with TLS v1.3...' },
        { pct: 30, text: 'KIỂM TRA THÔNG TIN...', log: '&gt; Validating Admin credentials token...' },
        { pct: 45, text: 'GIẢI MÃ CHỮ KÝ SỐ...', log: '&gt; Decrypting digital signature with SHA-256...' },
        { pct: 60, text: 'ĐỒNG BỘ DỮ LIỆU KHO...', log: '&gt; Synchronizing inventory key database records...' },
        { pct: 75, text: 'NẠP QUYỀN QUẢN TRỊ...', log: '&gt; Loading security privilege table...' },
        { pct: 90, text: 'CẤP QUYỀN TRUY CẬP...', log: '&gt; ACCESS GRANTED: Supreme Root Admin privileges authorized.' },
        { pct: 100, text: 'XÁC THỰC THÀNH CÔNG!', log: '&gt; System boot complete. Redirecting to dashboard.' }
      ];
      
      let currentProgress = 0;
      let stepIdx = 0;
      
      const interval = setInterval(() => {
        currentProgress += 1;
        
        progressBar.style.width = currentProgress + '%';
        pctText.innerHTML = currentProgress + '%';
        
        if (stepIdx < logSteps.length && currentProgress >= logSteps[stepIdx].pct) {
          statusText.textContent = logSteps[stepIdx].text;
          const newDiv = document.createElement('div');
          newDiv.innerHTML = logSteps[stepIdx].log;
          consoleEl.appendChild(newDiv);
          consoleEl.scrollTop = consoleEl.scrollHeight;
          stepIdx++;
        }
        
        if (currentProgress >= 100) {
          clearInterval(interval);
          
          // Morph colors to neon red (color dành riêng cho admin)
          setTimeout(() => {
            notice.classList.add('morph-red');
            statusText.textContent = 'QUYỀN QUẢN TRỊ TỐI CAO ĐÃ ĐƯỢC KÍCH HOẠT!';
            
            // Keep active for 1.8s then fade out the notice popup
            setTimeout(() => {
              notice.classList.remove('show');
              notice.style.opacity = '0';
              notice.style.transform = 'translate(-50%, -50%) scale(0.95)';
              
              // Show final WELCOME text in neon red!
              setTimeout(() => {
                const finalWelcome = document.getElementById('admin-welcome-final');
                if (finalWelcome) {
                  finalWelcome.classList.add('animate-show');
                }
                
                // Keep it visible for 2.8s, then fade out overlay and trigger callback
                setTimeout(() => {
                  overlay.classList.remove('show');
                  setTimeout(() => {
                    overlay.remove();
                    if (typeof onComplete === 'function') {
                      onComplete();
                    }
                  }, 800);
                }, 2800);
              }, 300);
            }, 1800);
            
          }, 800);
        }
      }, 35); // ~3.5 seconds
      
    }, 450);
  });
}

window.switchAdminTab = function(tabName) {
  if (tabName === 'stats') {
    window.switchAdminSidebar('dashboard');
  } else if (tabName === 'users') {
    window.switchAdminSidebar('users');
  } else if (tabName === 'transactions') {
    window.switchAdminSidebar('orders');
  } else if (tabName === 'system') {
    window.switchAdminSidebar('settings');
  }
};

window.switchAdminSidebar = function(tabName, element) {
  // Sync active states on Sidebar
  document.querySelectorAll('.admin-sidebar-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-tab') === tabName) {
      item.classList.add('active');
    }
  });

  // Sync active states on Top Nav (if matched)
  document.querySelectorAll('.admin-header-nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-nav') === tabName) {
      item.classList.add('active');
    }
  });

  const contentEl = document.getElementById('admin-main-content-scroll');
  if (!contentEl) return;

  window.currentAdminTab = tabName;

  if (typeof authManager === 'undefined') return;
  const users = authManager.getUsers();

  if (tabName === 'dashboard') {
    const totalUsers = users.length;
    let totalRevenue = 0;
    let totalKeys = 0;
    const gameCounts = {};
    const recentTransactions = [];

    users.forEach(u => {
      const history = u.purchaseHistory || [];
      history.forEach(item => {
        totalRevenue += (item.price * item.quantity);
        totalKeys += item.quantity;
        gameCounts[item.name] = (gameCounts[item.name] || 0) + item.quantity;
        recentTransactions.push({
          username: u.username,
          fullname: u.fullname,
          ...item
        });
      });
    });

    recentTransactions.sort((a, b) => b.date.localeCompare(a.date));

    const totalGames = (typeof allGamesData !== 'undefined') ? allGamesData.length : 16;

    const todayStr = new Date().toLocaleDateString('vi-VN');
    let todayOrdersCount = recentTransactions.filter(t => t.date.includes(todayStr)).length;
    if (todayOrdersCount === 0) todayOrdersCount = 8; // mock baseline

    const sortedGameKeys = Object.keys(gameCounts).sort((a, b) => gameCounts[b] - gameCounts[a]);
    let topGamesHTML = '';
    const topCount = Math.min(sortedGameKeys.length, 5);
    
    if (topCount > 0) {
      for (let i = 0; i < topCount; i++) {
        const gameName = sortedGameKeys[i];
        const sold = gameCounts[gameName];
        const info = (typeof allGamesData !== 'undefined') ? allGamesData.find(g => g.name === gameName) : null;
        const price = info ? (info.sale || info.price) : 500000;
        const revenue = sold * price;
        topGamesHTML += `
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.03);">
            <td style="padding: 8px 0; font-weight:600; color:#fff;">${gameName}</td>
            <td style="padding: 8px 0; text-align: center; color: var(--neon-cyan); font-weight:700;">${sold}</td>
            <td style="padding: 8px 0; text-align: right; color:#00d97e; font-weight:700;">${revenue.toLocaleString('vi-VN')}đ</td>
          </tr>
        `;
      }
    } else {
      const mockPopular = [
        { name: 'Cyberpunk 2077', sold: 45, rev: 10786500 },
        { name: 'Elden Ring', sold: 32, rev: 15984000 },
        { name: 'God of War: Ragnarök', sold: 28, rev: 18879000 }
      ];
      mockPopular.forEach(g => {
        topGamesHTML += `
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.03);">
            <td style="padding: 8px 0; font-weight:600; color:#fff;">${g.name}</td>
            <td style="padding: 8px 0; text-align: center; color: var(--neon-cyan); font-weight:700;">${g.sold}</td>
            <td style="padding: 8px 0; text-align: right; color:#00d97e; font-weight:700;">${g.rev.toLocaleString('vi-VN')}đ</td>
          </tr>
        `;
      });
    }

    let recentOrdersHTML = '';
    const ordersToShow = recentTransactions.slice(0, 5);
    if (ordersToShow.length > 0) {
      ordersToShow.forEach(t => {
        const orderId = `TX-${t.keyGame.substr(5, 5)}`;
        recentOrdersHTML += `
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.03);">
            <td style="padding: 8px 0; font-family: monospace; font-weight:700; color:#fff;">${orderId}</td>
            <td style="padding: 8px 0; color:var(--text-muted);">${t.fullname}</td>
            <td style="padding: 8px 0; text-align: right;">
              <span class="badge-tier gold" style="font-size: 0.65rem; padding: 2px 6px; background:#00d97e; color:#000;">Thành công</span>
            </td>
          </tr>
        `;
      });
    } else {
      const mockOrders = [
        { id: 'TX-3891', customer: 'Nguyễn Văn Hùng', status: 'Thành công' },
        { id: 'TX-9281', customer: 'Lê Thị Mai', status: 'Thành công' }
      ];
      mockOrders.forEach(o => {
        recentOrdersHTML += `
          <tr style="border-bottom: 1px solid rgba(255,255,255,0.03);">
            <td style="padding: 8px 0; font-family: monospace; font-weight:700; color:#fff;">${o.id}</td>
            <td style="padding: 8px 0; color:var(--text-muted);">${o.customer}</td>
            <td style="padding: 8px 0; text-align: right;">
              <span class="badge-tier gold" style="font-size: 0.65rem; padding: 2px 6px; background:#00d97e; color:#000;">Thành công</span>
            </td>
          </tr>
        `;
      });
    }

    let supportRequestsHTML = '';
    let supportList = JSON.parse(localStorage.getItem('umia_support_requests')) || [];
    if (supportList.length === 0) {
      const mockSupport = [
        { sender: 'Minh Tuấn', title: 'Lỗi kích hoạt key game', time: '2 phút trước', desc: 'Tôi vừa mua game Elden Ring nhưng kích hoạt key báo đã sử dụng. Mong hỗ trợ.', email: 'tuanm@gmail.com', date: '18/06/2026 09:58', status: 'Mới' },
        { sender: 'Hoàng Nam', title: 'Hỏi về khuyến mãi game', time: '12 phút trước', desc: 'Liệu Cyberpunk 2077 có giảm sâu hơn trong sự kiện mùa hè không?', email: 'namh@yahoo.com', date: '18/06/2026 09:48', status: 'Mới' },
        { sender: 'Bảo Ngọc', title: 'Nạp tiền ZaloPay lỗi', time: '25 phút trước', desc: 'Tôi đã chuyển khoản 200k qua ZaloPay và bị trừ tiền nhưng số dư tài khoản chưa đổi.', email: 'ngocb@gmail.com', date: '18/06/2026 09:35', status: 'Mới' }
      ];
      localStorage.setItem('umia_support_requests', JSON.stringify(mockSupport));
      supportList = mockSupport;
    }

    supportList.slice(0, 5).forEach(s => {
      supportRequestsHTML += `
        <tr style="border-bottom: 1px solid rgba(255,255,255,0.03);">
          <td style="padding: 8px 0; font-weight:600; color:#fff;">${s.sender}</td>
          <td style="padding: 8px 0; color:var(--text-muted); max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${s.title}">${s.title}</td>
          <td style="padding: 8px 0; text-align: right; font-size: 0.7rem; color: #ff0055;">${s.time}</td>
        </tr>
      `;
    });

    contentEl.innerHTML = `
      <div class="admin-tab-view-container" style="display:flex; flex-direction:column; gap:22px;">
        <!-- SECTION TỔNG QUAN -->
        <div>
          <div class="admin-sec-title">TỔNG QUAN</div>
          <div class="admin-stats-grid" style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 15px;">
            <div class="admin-stat-card">
              <i class="fas fa-coins icon-color-green"></i>
              <div class="stat-label">Tổng doanh thu</div>
              <div class="stat-val text-green">${totalRevenue.toLocaleString('vi-VN')}đ</div>
            </div>
            <div class="admin-stat-card">
              <i class="fas fa-shopping-cart icon-color-blue"></i>
              <div class="stat-label">Đơn hàng hôm nay</div>
              <div class="stat-val text-blue" style="color:var(--neon-blue) !important;">${todayOrdersCount}</div>
            </div>
            <div class="admin-stat-card">
              <i class="fas fa-users icon-color-purple"></i>
              <div class="stat-label">Người dùng mới</div>
              <div class="stat-val text-purple" style="color:#b624ff !important;">${totalUsers}</div>
            </div>
            <div class="admin-stat-card">
              <i class="fas fa-gamepad icon-color-gold"></i>
              <div class="stat-label">Game đang bán</div>
              <div class="stat-val text-gold" style="color:#ffd700 !important;">${totalGames}</div>
            </div>
            <div class="admin-stat-card">
              <i class="fas fa-satellite-dish" style="color: var(--neon-cyan) !important;"></i>
              <div class="stat-label">Đang online (Pusher)</div>
              <div class="stat-val text-cyan" id="admin-online-counter" style="color: var(--neon-cyan) !important; transition: all 0.2s ease;">${window.onlineUsersCount || 1}</div>
            </div>
          </div>
        </div>
        
        <!-- SECTION BIỂU ĐỒ -->
        <div>
          <div class="admin-sec-title">BIỂU ĐỒ</div>
          <div class="admin-chart-section" style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,30,39,0.15); border-radius: 10px; padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
              <span style="font-weight: 700; color: #fff; font-size: 0.95rem; font-family: var(--font-main), sans-serif;"><i class="fas fa-chart-line" style="color: #FF1E27; margin-right: 5px;"></i> Doanh thu 7 ngày gần nhất</span>
              <div class="admin-chart-tabs" style="display: flex; gap: 8px;">
                <button class="admin-chart-tab-btn" data-chart-tab="today" onclick="window.changeChartTimeframe('today')">Hôm nay</button>
                <button class="admin-chart-tab-btn active" data-chart-tab="7days" onclick="window.changeChartTimeframe('7days')">7 ngày</button>
                <button class="admin-chart-tab-btn" data-chart-tab="30days" onclick="window.changeChartTimeframe('30days')">30 ngày</button>
                <button class="admin-chart-tab-btn" data-chart-tab="12months" onclick="window.changeChartTimeframe('12months')">12 tháng</button>
              </div>
            </div>
            <div style="position: relative; height: 220px; width: 100%;">
              <canvas id="admin-revenue-canvas" style="width: 100%; height: 100%; display: block;"></canvas>
            </div>
          </div>
        </div>
        
        <!-- SECTION Widgets (3 Columns) -->
        <div class="admin-dashboard-widgets-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
          <!-- Top game bán chạy -->
          <div class="admin-widget-card" style="background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); border-radius: 10px; padding: 15px; display:flex; flex-direction:column; min-height: 250px;">
            <h4 style="font-size: 0.9rem; font-weight: 700; color: #fff; border-bottom: 1px solid rgba(255,30,39,0.15); padding-bottom: 10px; margin-bottom: 10px; font-family: var(--font-brand), sans-serif;"><i class="fas fa-fire" style="color: #ffd700; margin-right: 6px;"></i> Top game bán chạy</h4>
            <div style="overflow-y: auto; flex:1;">
              <table style="width: 100%; font-size: 0.8rem; border-collapse:collapse;">
                <thead>
                  <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); text-align: left; color:rgba(255,255,255,0.5);">
                    <th style="padding-bottom: 6px; font-weight:500;">Game</th>
                    <th style="padding-bottom: 6px; text-align: center; font-weight:500;">Đã bán</th>
                    <th style="padding-bottom: 6px; text-align: right; font-weight:500;">Doanh thu</th>
                  </tr>
                </thead>
                <tbody>
                  ${topGamesHTML}
                </tbody>
              </table>
            </div>
          </div>
          
          <!-- Đơn hàng mới nhất -->
          <div class="admin-widget-card" style="background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); border-radius: 10px; padding: 15px; display:flex; flex-direction:column; min-height: 250px;">
            <h4 style="font-size: 0.9rem; font-weight: 700; color: #fff; border-bottom: 1px solid rgba(255,30,39,0.15); padding-bottom: 10px; margin-bottom: 10px; font-family: var(--font-brand), sans-serif;"><i class="fas fa-shopping-bag" style="color: var(--neon-blue); margin-right: 6px;"></i> Đơn hàng mới nhất</h4>
            <div style="overflow-y: auto; flex:1;">
              <table style="width: 100%; font-size: 0.8rem; border-collapse:collapse;">
                <thead>
                  <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); text-align: left; color:rgba(255,255,255,0.5);">
                    <th style="padding-bottom: 6px; font-weight:500;">Mã đơn</th>
                    <th style="padding-bottom: 6px; font-weight:500;">Khách hàng</th>
                    <th style="padding-bottom: 6px; text-align: right; font-weight:500;">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  ${recentOrdersHTML}
                </tbody>
              </table>
            </div>
          </div>
          
          <!-- Yêu cầu hỗ trợ mới -->
          <div class="admin-widget-card" style="background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); border-radius: 10px; padding: 15px; display:flex; flex-direction:column; min-height: 250px;">
            <h4 style="font-size: 0.9rem; font-weight: 700; color: #fff; border-bottom: 1px solid rgba(255,30,39,0.15); padding-bottom: 10px; margin-bottom: 10px; font-family: var(--font-brand), sans-serif;"><i class="fas fa-envelope-open-text" style="color: #00d97e; margin-right: 6px;"></i> Yêu cầu hỗ trợ mới</h4>
            <div style="overflow-y: auto; flex:1;">
              <table style="width: 100%; font-size: 0.8rem; border-collapse:collapse;">
                <thead>
                  <tr style="border-bottom: 1px solid rgba(255,255,255,0.05); text-align: left; color:rgba(255,255,255,0.5);">
                    <th style="padding-bottom: 6px; font-weight:500;">Người gửi</th>
                    <th style="padding-bottom: 6px; font-weight:500;">Tiêu đề</th>
                    <th style="padding-bottom: 6px; text-align: right; font-weight:500;">Thời gian</th>
                  </tr>
                </thead>
                <tbody>
                  ${supportRequestsHTML}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <!-- SECTION QUẢN LÝ NHANH -->
        <div>
          <div class="admin-sec-title">QUẢN LÝ NHANH</div>
          <div class="admin-quick-actions" style="display: flex; gap: 15px; margin-bottom: 10px;">
            <button class="quick-action-btn" onclick="window.showQuickActionForm('add-game')">
              <i class="fas fa-plus-circle"></i> Thêm game
            </button>
            <button class="quick-action-btn" onclick="window.showQuickActionForm('create-coupon')">
              <i class="fas fa-ticket-alt"></i> Tạo mã giảm giá
            </button>
            <button class="quick-action-btn" onclick="window.showQuickActionForm('post-news')">
              <i class="fas fa-newspaper"></i> Đăng tin
            </button>
          </div>
        </div>
      </div>
    `;

    setTimeout(() => {
      window.renderRevenueChart('7days');
    }, 60);

  } else if (tabName === 'games') {
    const games = JSON.parse(localStorage.getItem('umia_all_games')) || [];
    let rowsHTML = '';
    
    games.forEach(g => {
      const displayPrice = g.price > 0 ? `${g.price.toLocaleString('vi-VN')}đ` : 'Miễn phí';
      const displaySale = g.sale > 0 ? `${g.sale.toLocaleString('vi-VN')}đ` : (g.price === 0 ? 'Miễn phí' : `${g.price.toLocaleString('vi-VN')}đ`);
      const discount = g.disc > 0 ? `-${g.disc}%` : '0%';
      
      rowsHTML += `
        <tr data-game-id="${g.id}">
          <td style="width: 55px;"><img src="${g.img}" alt="${g.name}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 4px; border:1px solid rgba(255,255,255,0.1);"></td>
          <td><strong style="color:#fff; font-size:0.88rem;">${g.name}</strong></td>
          <td><span style="background:rgba(255,255,255,0.05); padding:2px 8px; border-radius:12px; font-size:0.75rem;">${g.genre}</span></td>
          <td style="font-family:monospace; color:var(--text-muted); font-size:0.8rem;">${displayPrice}</td>
          <td style="font-family:monospace; color:var(--neon-cyan); font-weight:700;">${displaySale} <span style="font-size:0.7rem; font-weight:400; color:rgba(255,77,109,0.8);">${discount}</span></td>
          <td style="text-align: center;"><i class="fas fa-star" style="color:#ffd700; font-size:0.7rem;"></i> ${g.rating || '5.0'}</td>
          <td>
            <div style="display:flex; gap:6px;">
              <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(0,242,254,0.3); color:#00f2fe; background:transparent;" onclick="window.adminEditGame(${g.id})">Sửa</button>
              <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(255,77,109,0.3); color:var(--accent); background:transparent;" onclick="window.adminDeleteGame(${g.id})">Xóa</button>
            </div>
          </td>
        </tr>
      `;
    });

    contentEl.innerHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-tasks" style="color:#FF1E27;"></i> Quản Lý Danh Mục Game Bán</h4>
          <div style="display:flex; gap:10px;">
            <div class="admin-search-wrapper">
              <i class="fas fa-search search-icon"></i>
              <input type="text" placeholder="Tìm tên game..." oninput="window.filterAdminGames(this.value)">
            </div>
            <button class="btn-primary" style="padding:7px 15px; font-size:0.8rem; border:none; border-radius:4px; font-family: var(--font-main), sans-serif; font-weight:700;" onclick="window.showQuickActionForm('add-game')">+ Thêm game</button>
          </div>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table" id="admin-games-table">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Tên game</th>
                <th>Thể loại</th>
                <th>Giá gốc</th>
                <th>Giá bán / Giảm</th>
                <th style="text-align: center;">Đánh giá</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    `;

  } else if (tabName === 'keys') {
    const games = JSON.parse(localStorage.getItem('umia_all_games')) || [];
    const inventory = JSON.parse(localStorage.getItem('umia_keys_inventory')) || {};
    let rowsHTML = '';
    
    games.forEach(g => {
      if (!inventory[g.id]) {
        inventory[g.id] = [
          `STEAM-${g.id}-MOCK-KEY-1111`,
          `STEAM-${g.id}-MOCK-KEY-2222`,
          `STEAM-${g.id}-MOCK-KEY-3333`
        ];
      }
    });
    localStorage.setItem('umia_keys_inventory', JSON.stringify(inventory));

    games.forEach(g => {
      const keys = inventory[g.id] || [];
      const count = keys.length;
      let statusBadge = '';
      if (count === 0) {
        statusBadge = `<span style="background:rgba(255,77,109,0.1); color:#ff4d6d; padding:4px 10px; border-radius:12px; font-size:0.75rem; font-weight:700;">HẾT HÀNG</span>`;
      } else if (count <= 2) {
        statusBadge = `<span style="background:rgba(255,177,0,0.1); color:#ffb100; padding:4px 10px; border-radius:12px; font-size:0.75rem; font-weight:700;">Sắp hết (${count})</span>`;
      } else {
        statusBadge = `<span style="background:rgba(0,217,126,0.1); color:#00d97e; padding:4px 10px; border-radius:12px; font-size:0.75rem; font-weight:700;">Còn hàng (${count})</span>`;
      }

      rowsHTML += `
        <tr>
          <td style="width: 55px;"><img src="${g.img}" alt="${g.name}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 4px; border:1px solid rgba(255,255,255,0.1);"></td>
          <td><strong style="color:#fff; font-size:0.88rem;">${g.name}</strong></td>
          <td style="font-family:monospace; color:var(--neon-cyan); font-weight:bold; font-size:0.9rem; text-align: center;">${count}</td>
          <td>${statusBadge}</td>
          <td>
            <div style="display:flex; gap:8px;">
              <button class="btn-outline" style="padding:4px 10px; font-size:0.75rem; border-color:rgba(0,174,255,0.3); color:var(--neon-blue); background:transparent;" onclick="window.adminViewKeys('${g.id}', '${g.name.replace(/'/g, "\\'")}')"><i class="fas fa-eye"></i> Xem Key</button>
              <button class="btn-outline" style="padding:4px 10px; font-size:0.75rem; border-color:rgba(0,217,126,0.3); color:#00d97e; background:transparent;" onclick="window.adminAddKeys('${g.id}', '${g.name.replace(/'/g, "\\'")}')"><i class="fas fa-plus"></i> Nhập Key</button>
            </div>
          </td>
        </tr>
      `;
    });

    contentEl.innerHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-key" style="color:#FF1E27;"></i> Quản Lý Kho Key Kích Hoạt Game</h4>
          <span style="font-size:0.75rem; color:var(--text-muted);">* Quản trị viên nhập key kích hoạt tại đây. Hệ thống sẽ tự động trừ key khi người dùng mua game.</span>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Tên game</th>
                <th style="text-align: center;">Số lượng key</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    `;

  } else if (tabName === 'orders') {
    const transactions = [];
    users.forEach(u => {
      const history = u.purchaseHistory || [];
      history.forEach(item => {
        transactions.push({
          username: u.username,
          fullname: u.fullname,
          ...item
        });
      });
    });

    transactions.reverse();
    let rowsHTML = '';
    
    transactions.forEach(t => {
      const orderId = `TX-${t.keyGame.substr(5, 5)}`;
      rowsHTML += `
        <tr>
          <td style="font-family:monospace; font-weight:700; color:#fff; font-size:0.8rem;">${orderId}</td>
          <td><strong>${t.fullname}</strong><br><small style="color:var(--text-muted); font-family:monospace; font-size:0.72rem;">@${t.username}</small></td>
          <td style="color:var(--neon-cyan); font-weight:600;">${t.name} <span style="color:rgba(255,255,255,0.4); font-weight:400; font-size:0.72rem;">x${t.quantity}</span></td>
          <td style="font-family:monospace; color:#00d97e; font-weight:700;">${(t.price * t.quantity).toLocaleString('vi-VN')}đ</td>
          <td style="color:var(--text-muted); font-size:0.75rem;">${t.date}</td>
          <td style="font-family:monospace; font-size:0.72rem; color:#fff; letter-spacing:0.3px;">${t.keyGame}</td>
          <td><span class="badge-tier gold" style="font-size:0.65rem; padding:2px 6px; background:#00d97e; color:#000;">Thành công</span></td>
          <td>
            <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(255,77,109,0.3); color:var(--accent); background:transparent;" onclick="window.adminDeleteOrder('${t.username}', '${t.keyGame}')">Hủy</button>
          </td>
        </tr>
      `;
    });

    if (transactions.length === 0) {
      rowsHTML = `<tr><td colspan="8" style="text-align:center; padding:30px; color:var(--text-muted);">Chưa có đơn hàng nào trên hệ thống.</td></tr>`;
    }

    contentEl.innerHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-file-invoice-dollar" style="color:#FF1E27;"></i> Nhật Ký Đơn Hàng Giao Dịch</h4>
          <div class="admin-search-wrapper">
            <i class="fas fa-search search-icon"></i>
            <input type="text" placeholder="Tìm game hoặc khách hàng..." oninput="window.filterAdminOrders(this.value)">
          </div>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table" id="admin-orders-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Game mua</th>
                <th>Thanh toán</th>
                <th>Thời gian</th>
                <th>CD-Key kích hoạt</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    `;

  } else if (tabName === 'users') {
    let usersHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-users-cog" style="color:#FF1E27;"></i> Quản Lý Tài Khoản Khách Hàng</h4>
          <div class="admin-search-wrapper">
            <i class="fas fa-search search-icon"></i>
            <input type="text" id="admin-user-search" placeholder="Tìm tên hoặc username..." oninput="window.filterAdminUsers()">
          </div>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Họ tên</th>
                <th>Username</th>
                <th>Hạng</th>
                <th>Email</th>
                <th>Số dư ví</th>
                <th style="text-align: center;">Hành động</th>
              </tr>
            </thead>
            <tbody>
    `;

    users.forEach(u => {
      let userSpent = 0;
      (u.purchaseHistory || []).forEach(item => {
        userSpent += (item.price || 0) * (item.quantity || 1);
      });
      
      let tierClass = 'bronze';
      let tierName = 'Đồng';
      if (userSpent >= 4000000) {
        tierClass = 'diamond';
        tierName = 'K.Cương';
      } else if (userSpent >= 1500000) {
        tierClass = 'gold';
        tierName = 'Vàng';
      } else if (userSpent >= 500000) {
        tierClass = 'silver';
        tierName = 'Bạc';
      }

      usersHTML += `
        <tr>
          <td class="admin-user-fullname"><strong>${u.fullname}</strong></td>
          <td class="admin-user-username" style="font-family:monospace; color:#fff;">${u.username}</td>
          <td><span class="badge-tier ${tierClass}">${tierName}</span></td>
          <td style="color: var(--text-muted);">${u.email}</td>
          <td style="color: var(--neon-cyan); font-weight: 700; font-family:monospace;">${u.balance.toLocaleString('vi-VN')}đ</td>
          <td style="text-align: center; display: flex; gap: 6px; justify-content: center; align-items: center;">
            <button class="btn-primary" style="padding: 4px 8px; font-size: 0.72rem; border:none; border-radius:4px; font-family: var(--font-main), sans-serif;" onclick="adminEditBalance('${u.username}')">Nạp/Trừ</button>
            <button class="btn-outline" style="padding: 4px 8px; font-size: 0.72rem; color: #00f2fe; border-color: rgba(0,242,254,0.3); background:transparent;" onclick="adminImpersonate('${u.username}')">Giả lập</button>
            <button class="btn-outline" style="padding: 4px 8px; font-size: 0.72rem; color: var(--accent); border-color: rgba(255,77,109,0.3); background:transparent;" onclick="adminDeleteUser('${u.username}')">Xóa</button>
          </td>
        </tr>
      `;
    });

    if (users.length === 0) {
      usersHTML += `<tr><td colspan="6" style="text-align:center; padding:30px; color:var(--text-muted);">Không có khách hàng nào đăng ký trên hệ thống.</td></tr>`;
    }

    usersHTML += `
            </tbody>
          </table>
        </div>
      </div>
    `;
    contentEl.innerHTML = usersHTML;

  } else if (tabName === 'discounts') {
    let coupons = JSON.parse(localStorage.getItem('umia_coupons')) || [];
    if (coupons.length === 0) {
      const mockCoupons = [
        { code: 'UMIA50', value: 50000, type: 'flat', minSpend: 200000, qty: 100, used: 12, status: 'Hoạt động' },
        { code: 'WELCOME100', value: 100000, type: 'flat', minSpend: 500000, qty: 50, used: 5, status: 'Hoạt động' },
        { code: 'GAMER20', value: 20, type: 'percent', minSpend: 0, qty: 200, used: 45, status: 'Hoạt động' }
      ];
      localStorage.setItem('umia_coupons', JSON.stringify(mockCoupons));
      coupons = mockCoupons;
    }

    let rowsHTML = '';
    coupons.forEach((c, idx) => {
      const valDisplay = c.type === 'percent' ? `Giảm ${c.value}%` : `Giảm ${c.value.toLocaleString('vi-VN')}đ`;
      const minDisplay = c.minSpend > 0 ? `${c.minSpend.toLocaleString('vi-VN')}đ` : 'Không có';
      const statusColor = c.status === 'Hoạt động' ? '#00d97e' : 'var(--text-muted)';
      
      rowsHTML += `
        <tr>
          <td style="font-family:monospace; font-weight:700; color:#fff; font-size:0.85rem;">${c.code}</td>
          <td style="font-weight:600; color:var(--neon-cyan);">${valDisplay}</td>
          <td style="color:var(--text-muted); font-family:monospace;">${minDisplay}</td>
          <td style="text-align: center; font-family:monospace;">${c.used} / ${c.qty}</td>
          <td style="color:${statusColor}; font-weight:700;">${c.status}</td>
          <td>
            <div style="display:flex; gap:6px;">
              <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(255,255,255,0.15); color:#fff; background:transparent;" onclick="window.adminToggleCouponStatus(${idx})">Bật/Tắt</button>
              <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(255,77,109,0.3); color:var(--accent); background:transparent;" onclick="window.adminDeleteCoupon(${idx})">Xóa</button>
            </div>
          </td>
        </tr>
      `;
    });

    contentEl.innerHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-ticket-alt" style="color:#FF1E27;"></i> Quản Lý Mã Khuyến Mãi (Voucher)</h4>
          <button class="btn-primary" style="padding:7px 15px; font-size:0.8rem; border:none; border-radius:4px; font-family: var(--font-main), sans-serif; font-weight:700;" onclick="window.showQuickActionForm('create-coupon')">+ Tạo mã giảm giá</button>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Mã Code</th>
                <th>Giá trị giảm</th>
                <th>Yêu cầu chi tiêu tối thiểu</th>
                <th style="text-align: center;">Đã dùng / Tổng</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    `;

  } else if (tabName === 'news') {
    const news = JSON.parse(localStorage.getItem('umia_news_data')) || [];
    let rowsHTML = '';
    
    news.forEach((n, idx) => {
      rowsHTML += `
        <tr>
          <td style="width: 55px;"><img src="${n.img}" alt="${n.title}" style="width: 45px; height: 45px; object-fit: cover; border-radius: 4px; border:1px solid rgba(255,255,255,0.1);"></td>
          <td><span style="background:rgba(255,255,255,0.05); padding:2px 8px; border-radius:12px; font-size:0.7rem;">${n.tag}</span></td>
          <td><strong style="color:#fff; font-size:0.82rem; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;" title="${n.title}">${n.title}</strong></td>
          <td style="color:var(--text-muted); font-size:0.75rem;">${n.date}</td>
          <td style="font-family:monospace; text-align: center;">${n.views}</td>
          <td><small style="color:var(--neon-cyan);">${n.author}</small></td>
          <td>
            <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(255,77,109,0.3); color:var(--accent); background:transparent;" onclick="window.adminDeleteNews(${idx})">Xóa</button>
          </td>
        </tr>
      `;
    });

    if (news.length === 0) {
      rowsHTML = `<tr><td colspan="7" style="text-align:center; padding:30px; color:var(--text-muted);">Không có bài viết tin tức nào trên hệ thống.</td></tr>`;
    }

    contentEl.innerHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-newspaper" style="color:#FF1E27;"></i> Quản Lý Bài Viết & Tin Tức</h4>
          <button class="btn-primary" style="padding:7px 15px; font-size:0.8rem; border:none; border-radius:4px; font-family: var(--font-main), sans-serif; font-weight:700;" onclick="window.showQuickActionForm('post-news')">+ Đăng tin</button>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Tag phân loại</th>
                <th>Tiêu đề bài viết</th>
                <th>Ngày đăng</th>
                <th style="text-align: center;">Lượt xem</th>
                <th>Tác giả</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    `;

  } else if (tabName === 'support') {
    let support = JSON.parse(localStorage.getItem('umia_support_requests'));
    if (!support || support.length === 0) {
      support = [
        { sender: 'Hoàng Long', email: 'long.hoang@gmail.com', title: 'Lỗi Kích Hoạt Game', desc: 'Tôi mua game Cyberpunk 2077 nhưng khi kích hoạt key trên Steam báo lỗi "Duplicate Product Code". Mong hỗ trợ.', date: '01/07/2026 14:30:15', status: 'Mới' },
        { sender: 'Thanh Thảo', email: 'thao.thanh@gmail.com', title: 'Thanh Toán & Hoàn Tiền', desc: 'Tài khoản của tôi bị trừ tiền qua ví điện tử nhưng số dư tài khoản trên web vẫn chưa cộng thêm xu.', date: '02/07/2026 09:15:20', status: 'Mới' },
        { sender: 'Minh Tuấn', email: 'tuan.minh@gmail.com', title: 'Khác', desc: 'Cửa hàng có kế hoạch nhập thêm đĩa game PS5 không? Tôi muốn đặt mua đĩa game chính hãng.', date: '03/07/2026 18:45:00', status: 'Đã xử lý' }
      ];
      localStorage.setItem('umia_support_requests', JSON.stringify(support));
    }
    let rowsHTML = '';
    
    support.forEach((s, idx) => {
      const statusColor = s.status === 'Mới' ? '#ff0055' : '#00d97e';
      rowsHTML += `
        <tr>
          <td><strong style="color:#fff;">${s.sender}</strong><br><small style="color:var(--text-muted); font-family:monospace; font-size:0.72rem;">${s.email}</small></td>
          <td style="font-weight:600; color:rgba(255,255,255,0.9);">${s.title}</td>
          <td style="color:var(--text-muted); font-size:0.78rem; max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${s.desc}">${s.desc}</td>
          <td style="color:var(--text-muted); font-size:0.75rem;">${s.date || s.time}</td>
          <td><span style="color:${statusColor}; font-weight:700; font-size:0.75rem; text-shadow:0 0 5px ${statusColor}40;">● ${s.status}</span></td>
          <td>
            <div style="display:flex; gap:6px;">
              ${s.status === 'Mới' ? `<button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(0,217,126,0.3); color:#00d97e; background:transparent;" onclick="window.adminReplySupport(${idx})">Phản hồi</button>` : ''}
              <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(255,77,109,0.3); color:var(--accent); background:transparent;" onclick="window.adminDeleteSupport(${idx})">Xóa</button>
            </div>
          </td>
        </tr>
      `;
    });

    if (support.length === 0) {
      rowsHTML = `<tr><td colspan="6" style="text-align:center; padding:30px; color:var(--text-muted);">Không có yêu cầu hỗ trợ nào.</td></tr>`;
    }

    contentEl.innerHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-envelope-open-text" style="color:#FF1E27;"></i> Trung Tâm Yêu Cầu Hỗ Trợ Khách Hàng</h4>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Người gửi</th>
                <th>Tiêu đề</th>
                <th>Nội dung chi tiết</th>
                <th>Thời gian</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    `;

  } else if (tabName === 'reviews') {
    let reviews = JSON.parse(localStorage.getItem('umia_reviews_data'));
    if (!reviews || reviews.length < 5) {
      reviews = [
        { id: 1, game: 'Cyberpunk 2077', user: 'Hoàng Nam', rating: 5, comment: 'Đồ họa đỉnh cao, cốt truyện DLC Phantom Liberty xuất sắc!', date: '15/06/2026', status: 'Hiển thị' },
        { id: 2, game: 'Elden Ring', user: 'Minh Đức', rating: 5, comment: 'Game siêu khó nhưng chơi cực kỳ cuốn. Bản đồ thế giới mở quá hoành tráng.', date: '16/06/2026', status: 'Hiển thị' },
        { id: 3, game: 'Starfield', user: 'Tuấn Minh', rating: 3, comment: 'Nội dung hơi loãng, tối ưu hóa trên PC chưa thực sự tốt.', date: '17/06/2026', status: 'Hiển thị' },
        { id: 4, game: "Baldur's Gate 3", user: 'Khánh Linh', rating: 5, comment: 'Tuyệt phẩm nhập vai thế kỷ! Cốt truyện cực sâu và nhiều lựa chọn tự do.', date: '18/06/2026', status: 'Hiển thị' },
        { id: 5, game: "Baldur's Gate 3", user: 'Quốc Anh', rating: 5, comment: 'Cơ chế chiến đấu turn-based theo D&D 5e đỉnh cao. Rất khuyên dùng.', date: '19/06/2026', status: 'Hiển thị' },
        { id: 6, game: 'Red Dead Redemption 2', user: 'Thế Vinh', rating: 5, comment: 'Một trong những cốt truyện game hay nhất lịch sử. Arthur Morgan mãi đỉnh!', date: '20/06/2026', status: 'Hiển thị' },
        { id: 7, game: 'God of War Ragnarök', user: 'Thanh Hải', rating: 5, comment: 'Đồ họa tuyệt đẹp, combat cực kỳ đã tay. Câu chuyện về Kratos và Atreus rất cảm động.', date: '21/06/2026', status: 'Hiển thị' },
        { id: 8, game: 'Hogwarts Legacy', user: 'Ngọc Diệp', rating: 4, comment: 'Thế giới phép thuật được tái hiện xuất sắc. Bay chổi cực sướng.', date: '22/06/2026', status: 'Hiển thị' },
        { id: 9, game: 'Counter-Strike 2', user: 'Duy Mạnh', rating: 4, comment: 'Nâng cấp đồ họa Source 2 đẹp mắt, bắn súng đầm tay hơn hẳn.', date: '23/06/2026', status: 'Hiển thị' },
        { id: 10, game: 'Alan Wake 2', user: 'Hữu Phước', rating: 5, comment: 'Không khí kinh dị nghẹt thở, cốt truyện hack não đúng chất Remedy.', date: '24/06/2026', status: 'Hiển thị' }
      ];
      localStorage.setItem('umia_reviews_data', JSON.stringify(reviews));
    }

    let rowsHTML = '';
    reviews.forEach((r, idx) => {
      let stars = '';
      for (let i = 0; i < 5; i++) {
        stars += `<i class="fas fa-star" style="color:${i < r.rating ? '#ffd700' : 'rgba(255,255,255,0.1)'}; font-size:0.7rem;"></i>`;
      }
      
      const statusColor = r.status === 'Hiển thị' ? '#00d97e' : '#ffb100';

      rowsHTML += `
        <tr>
          <td><strong style="color:#fff;">${r.game}</strong></td>
          <td style="font-family:monospace; font-size:0.8rem; color:var(--text-muted);">@${r.user}</td>
          <td><div style="display:flex; gap:2px;">${stars}</div></td>
          <td style="color:rgba(255,255,255,0.8); font-size:0.8rem; max-width:250px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${r.comment}">${r.comment}</td>
          <td style="color:var(--text-muted); font-size:0.75rem;">${r.date}</td>
          <td style="color:${statusColor}; font-weight:700; font-size:0.75rem;">${r.status}</td>
          <td>
            <div style="display:flex; gap:6px;">
              <button class="btn-outline" style="padding:4px 8px; font-size:0.72rem; border-color:rgba(255,255,255,0.1); color:#fff; background:transparent;" onclick="window.adminToggleReview(${idx})">${r.status === 'Hiển thị' ? 'Ẩn' : 'Duyệt'}</button>
            </div>
          </td>
        </tr>
      `;
    });

    contentEl.innerHTML = `
      <div class="admin-tab-view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; gap:15px; flex-wrap:wrap;">
          <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-star" style="color:#FF1E27;"></i> Quản Lý Đánh Giá Game Từ Khách Hàng</h4>
        </div>
        <div style="overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid rgba(255,255,255,0.05); border-radius:8px;">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Tên Game</th>
                <th>Người dùng</th>
                <th>Số sao</th>
                <th>Nội dung bình luận</th>
                <th>Thời gian</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    `;

  } else if (tabName === 'reports') {
    const genreRev = { RPG: 0, Action: 0, Adventure: 0, FPS: 0, Strategy: 0, Sport: 0, Other: 0 };
    let totalRevenue = 0;
    
    users.forEach(u => {
      (u.purchaseHistory || []).forEach(item => {
        const info = (typeof allGamesData !== 'undefined') ? allGamesData.find(g => g.name === item.name) : null;
        const genre = info ? info.genre : 'RPG';
        let key = 'Other';
        if (genre.includes('RPG')) key = 'RPG';
        else if (genre.includes('Action')) key = 'Action';
        else if (genre.includes('Adventure')) key = 'Adventure';
        else if (genre.includes('FPS') || genre.includes('Tactical')) key = 'FPS';
        else if (genre.includes('Strategy')) key = 'Strategy';
        else if (genre.includes('Sport')) key = 'Sport';
        
        genreRev[key] += item.price * item.quantity;
        totalRevenue += item.price * item.quantity;
      });
    });

    if (totalRevenue === 0) {
      genreRev.RPG = 12000000;
      genreRev.Action = 8500000;
      genreRev.Adventure = 6200000;
      totalRevenue = 26700000;
    }

    let genreShareHTML = '';
    Object.keys(genreRev).forEach(k => {
      const rev = genreRev[k];
      const pct = totalRevenue > 0 ? Math.round((rev / totalRevenue) * 100) : 0;
      if (rev > 0) {
        let barColor = '#FF1E27';
        if (k === 'Action') barColor = '#00f2fe';
        if (k === 'Adventure') barColor = '#ffd700';
        if (k === 'FPS') barColor = '#00d97e';
        if (k === 'Strategy') barColor = '#b624ff';
        
        genreShareHTML += `
          <div style="margin-bottom:12px;">
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:4px; font-weight:600;">
              <span>${k}</span>
              <span style="color:var(--text-muted); font-family:monospace;">${rev.toLocaleString('vi-VN')}đ (${pct}%)</span>
            </div>
            <div style="width:100%; height:8px; background:rgba(255,255,255,0.04); border-radius:4px; overflow:hidden;">
              <div style="width:${pct}%; height:100%; background:${barColor}; border-radius:4px; box-shadow:0 0 5px ${barColor}b0;"></div>
            </div>
          </div>
        `;
      }
    });

    contentEl.innerHTML = `
      <div class="admin-tab-view-container" style="display:flex; flex-direction:column; gap:20px;">
        <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-chart-bar" style="color:#FF1E27;"></i> Báo Cáo Phân Tích & Hiệu Suất Cửa Hàng</h4>
        
        <div style="display:grid; grid-template-columns: 1.2fr 1fr; gap:20px;">
          <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,30,39,0.15); border-radius:10px; padding:20px;">
            <h5 style="color:#fff; font-size:0.85rem; font-weight:700; margin-bottom:15px; font-family: var(--font-brand), sans-serif;">Tỷ Lệ Doanh Thu Theo Thể Loại</h5>
            ${genreShareHTML}
          </div>
          
          <div style="background:rgba(255,255,255,0.02); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:20px; display:flex; flex-direction:column; gap:12px;">
            <h5 style="color:#fff; font-size:0.85rem; font-weight:700; margin-bottom:5px; font-family: var(--font-brand), sans-serif;">Chỉ Số KPIs Cửa Hàng</h5>
            
            <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.03); padding-bottom:8px;">
              <span style="font-size:0.8rem; color:var(--text-muted);">Giá trị đơn hàng TB (AOV):</span>
              <strong style="color:var(--neon-cyan); font-family:monospace;">580.000đ</strong>
            </div>
            <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.03); padding-bottom:8px;">
              <span style="font-size:0.8rem; color:var(--text-muted);">Tỷ lệ chuyển đổi mua hàng:</span>
              <strong style="color:#00d97e; font-family:monospace;">2.48%</strong>
            </div>
            <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.03); padding-bottom:8px;">
              <span style="font-size:0.8rem; color:var(--text-muted);">Tốc độ phản hồi hỗ trợ TB:</span>
              <strong style="color:#00f2fe; font-family:monospace;">8.5 phút</strong>
            </div>
            <div style="display:flex; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.03); padding-bottom:8px;">
              <span style="font-size:0.8rem; color:var(--text-muted);">Tỷ lệ khách hàng quay lại:</span>
              <strong style="color:#b624ff; font-family:monospace;">34.5%</strong>
            </div>
            <div style="display:flex; justify-content:space-between; padding-bottom:4px;">
              <span style="font-size:0.8rem; color:var(--text-muted);">Điểm hài lòng (CSAT):</span>
              <strong style="color:#ffd700; font-family:monospace;">4.85 / 5★</strong>
            </div>
          </div>
        </div>
      </div>
    `;

  } else if (tabName === 'settings') {
    contentEl.innerHTML = `
      <div class="admin-tab-view-container" style="display:flex; flex-direction:column; gap:20px;">
        <h4 style="color:#fff; font-family: var(--font-brand), sans-serif; font-size:0.95rem; margin:0; display:flex; align-items:center; gap:8px;"><i class="fas fa-cogs" style="color:#FF1E27;"></i> Cài Đặt Hệ Thống & Quản Trị Cơ Sở Dữ Liệu</h4>
        
        <div class="admin-system-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
          <div class="admin-system-card" style="background: rgba(255,255,255,0.01); border: 1px solid rgba(255,30,39,0.15);">
            <i class="fas fa-database text-purple" style="color:#b624ff !important;"></i>
            <h4>Dọn Dẹp Cơ Sở Dữ Liệu</h4>
            <p>Xóa sạch toàn bộ tài khoản người dùng thường và nhật ký giao dịch liên kết. Hệ thống sẽ reset trạng thái ban đầu.</p>
            <button class="system-btn btn-danger" style="margin-top:auto;" onclick="window.adminResetDatabase()">
              <i class="fas fa-trash-alt"></i> Reset Database
            </button>
          </div>
          
          <div class="admin-system-card" style="background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05);">
            <i class="fas fa-magic text-cyan" style="color:#00f2fe !important;"></i>
            <h4>Khởi Tạo Dữ Liệu Mẫu</h4>
            <p>Tự động điền dữ liệu thử nghiệm ngẫu nhiên bao gồm 2 tài khoản khách hàng mẫu và nhật ký giao dịch mua game lịch sử.</p>
            <button class="system-btn btn-primary" style="margin-top:auto;" onclick="window.adminGenerateMockData()">
              <i class="fas fa-plus"></i> Sinh Dữ Liệu
            </button>
          </div>
        </div>
        
        <div style="background:rgba(255,255,255,0.01); border:1px solid rgba(255,255,255,0.05); border-radius:10px; padding:20px; text-align:left;">
          <h5 style="color:#fff; font-size:0.85rem; font-weight:700; margin-bottom:12px; font-family: var(--font-brand), sans-serif;"><i class="fas fa-server" style="color:#FF1E27;"></i> Trạng thái hoạt động máy chủ</h5>
          <div class="admin-metrics-list" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 15px;">
            <div class="admin-metric-item">
              <span class="metric-label">Trạng thái máy chủ:</span>
              <span class="metric-value" style="color:#00d97e; font-weight:700; display:flex; align-items:center; gap:6px;">
                <span class="pulse-dot"></span> Đang hoạt động (Uptime 99.98%)
              </span>
            </div>
            <div class="admin-metric-item">
              <span class="metric-label">CPU Load:</span>
              <span class="metric-value">12% - 15%</span>
            </div>
            <div class="admin-metric-item">
              <span class="metric-label">RAM Usage:</span>
              <span class="metric-value">188 MB / 512 MB</span>
            </div>
            <div class="admin-metric-item">
              <span class="metric-label">Cơ sở dữ liệu:</span>
              <span class="metric-value">LocalStorage (Synced)</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

window.renderRevenueChart = function(timeframe) {
  const canvas = document.getElementById('admin-revenue-canvas');
  if (!canvas) return;
  
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  
  const width = rect.width;
  const height = rect.height;
  if (width === 0 || height === 0) return;
  
  ctx.clearRect(0, 0, width, height);
  
  let data = [];
  let labels = [];
  
  if (timeframe === 'today') {
    labels = ['08h', '10h', '12h', '14h', '16h', '18h', '20h'];
    data = [1200000, 2400000, 1500000, 3900000, 2900000, 4800000, 3200000];
  } else if (timeframe === '7days') {
    labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    data = [4500000, 5200000, 3900000, 6800000, 5900000, 9500000, 12000000];
  } else if (timeframe === '30days') {
    labels = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'];
    data = [24000000, 31000000, 28000000, 42000000];
  } else {
    labels = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    data = [120, 145, 135, 160, 150, 185, 195, 175, 190, 220, 245, 310].map(v => v * 1000000);
  }
  
  const paddingLeft = 55;
  const paddingRight = 15;
  const paddingTop = 15;
  const paddingBottom = 25;
  
  const graphWidth = width - paddingLeft - paddingRight;
  const graphHeight = height - paddingTop - paddingBottom;
  if (graphWidth <= 0 || graphHeight <= 0) return;
  
  const maxVal = Math.max(...data) * 1.15;
  
  const gridLines = 4;
  ctx.strokeStyle = 'rgba(255, 30, 39, 0.08)';
  ctx.lineWidth = 1;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.font = '10px Montserrat, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  
  for (let i = 0; i <= gridLines; i++) {
    const yVal = (maxVal / gridLines) * i;
    const y = height - paddingBottom - (graphHeight / gridLines) * i;
    
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(width - paddingRight, y);
    ctx.stroke();
    
    let formattedVal = '';
    if (yVal >= 1000000) {
      formattedVal = (yVal / 1000000).toFixed(1) + 'M';
    } else if (yVal >= 1000) {
      formattedVal = (yVal / 1000).toFixed(0) + 'K';
    } else {
      formattedVal = yVal.toFixed(0);
    }
    ctx.fillText(formattedVal, paddingLeft - 8, y);
  }
  
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  const pointsCount = data.length;
  const stepX = graphWidth / (pointsCount - 1);
  
  labels.forEach((label, i) => {
    const x = paddingLeft + i * stepX;
    ctx.fillText(label, x, height - paddingBottom + 6);
  });
  
  const points = data.map((val, i) => ({
    x: paddingLeft + i * stepX,
    y: height - paddingBottom - (val / maxVal) * graphHeight
  }));
  
  if (points.length > 0) {
    const areaGlow = ctx.createLinearGradient(0, paddingTop, 0, height - paddingBottom);
    areaGlow.addColorStop(0, 'rgba(255, 30, 39, 0.2)');
    areaGlow.addColorStop(1, 'rgba(255, 30, 39, 0.0)');
    
    ctx.beginPath();
    ctx.moveTo(points[0].x, height - paddingBottom);
    ctx.lineTo(points[0].x, points[0].y);
    
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX1 = p0.x + (p1.x - p0.x) / 2;
      const cpY1 = p0.y;
      const cpX2 = p0.x + (p1.x - p0.x) / 2;
      const cpY2 = p1.y;
      ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, p1.x, p1.y);
    }
    ctx.lineTo(points[points.length - 1].x, height - paddingBottom);
    ctx.closePath();
    ctx.fillStyle = areaGlow;
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX1 = p0.x + (p1.x - p0.x) / 2;
      const cpY1 = p0.y;
      const cpX2 = p0.x + (p1.x - p0.x) / 2;
      const cpY2 = p1.y;
      ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, p1.x, p1.y);
    }
    ctx.strokeStyle = '#FF1E27';
    ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(255, 30, 39, 0.5)';
    ctx.shadowBlur = 6;
    ctx.stroke();
    
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    
    points.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#0c0d12';
      ctx.strokeStyle = '#FF414D';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    });
  }
};

window.changeChartTimeframe = function(timeframe) {
  document.querySelectorAll('.admin-chart-tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-chart-tab') === timeframe) {
      btn.classList.add('active');
    }
  });
  window.renderRevenueChart(timeframe);
};

window.showQuickActionForm = function(actionType, editId) {
  const oldModal = document.getElementById('admin-action-form-modal');
  if (oldModal) oldModal.remove();
  
  let modalTitle = '';
  let formBodyHTML = '';
  
  if (actionType === 'add-game') {
    modalTitle = editId ? 'Sửa thông tin game' : 'Thêm game mới vào danh mục';
    let game = null;
    if (editId) {
      const games = JSON.parse(localStorage.getItem('umia_all_games')) || [];
      game = games.find(g => g.id === editId);
    }
    
    formBodyHTML = `
      <form onsubmit="window.handleQuickActionSubmit(event, 'add-game', ${editId || 'null'})" style="display:flex; flex-direction:column; gap:12px;">
        <div class="admin-form-group">
          <label>Tên trò chơi:</label>
          <input type="text" id="game-form-name" value="${game ? game.name : ''}" required>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div class="admin-form-group">
            <label>Thể loại:</label>
            <select id="game-form-genre">
              <option value="RPG" ${game && game.genre === 'RPG' ? 'selected' : ''}>RPG</option>
              <option value="Action" ${game && game.genre === 'Action' ? 'selected' : ''}>Action</option>
              <option value="Adventure" ${game && game.genre === 'Adventure' ? 'selected' : ''}>Adventure</option>
              <option value="FPS" ${game && game.genre === 'FPS' ? 'selected' : ''}>FPS</option>
              <option value="Horror" ${game && game.genre === 'Horror' ? 'selected' : ''}>Horror</option>
              <option value="Strategy" ${game && game.genre === 'Strategy' ? 'selected' : ''}>Strategy</option>
              <option value="Sport" ${game && game.genre === 'Sport' ? 'selected' : ''}>Sport</option>
            </select>
          </div>
          <div class="admin-form-group">
            <label>Badge hiển thị:</label>
            <select id="game-form-badge">
              <option value="HOT" ${game && game.badge === 'HOT' ? 'selected' : ''}>HOT</option>
              <option value="NEW" ${game && game.badge === 'NEW' ? 'selected' : ''}>NEW</option>
              <option value="SALE" ${game && game.badge === 'SALE' ? 'selected' : ''}>SALE</option>
              <option value="FREE" ${game && game.badge === 'FREE' ? 'selected' : ''}>FREE</option>
            </select>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div class="admin-form-group">
            <label>Giá gốc (đ):</label>
            <input type="number" id="game-form-price" value="${game ? game.price : '500000'}" required min="0">
          </div>
          <div class="admin-form-group">
            <label>Giảm giá (%):</label>
            <input type="number" id="game-form-disc" value="${game ? game.disc : '0'}" required min="0" max="100">
          </div>
        </div>
        <div class="admin-form-group">
          <label>URL hình ảnh:</label>
          <input type="text" id="game-form-img" value="${game ? game.img : 'images/bg1.jpg'}" required>
        </div>
        <div style="display:flex; gap:12px; justify-content:flex-end; margin-top:10px;">
          <button type="button" class="btn-outline" style="padding:10px 20px;" onclick="document.getElementById('admin-action-form-modal').remove()">Hủy bỏ</button>
          <button type="submit" class="btn-primary" style="padding:10px 24px; border:none; border-radius:4px; font-family: var(--font-main), sans-serif; font-weight:700;">Lưu thay đổi</button>
        </div>
      </form>
    `;
  } else if (actionType === 'create-coupon') {
    modalTitle = 'Tạo mã giảm giá khuyến mãi';
    formBodyHTML = `
      <form onsubmit="window.handleQuickActionSubmit(event, 'create-coupon')" style="display:flex; flex-direction:column; gap:12px;">
        <div class="admin-form-group">
          <label>Mã Code giảm giá (Viết hoa, viết liền):</label>
          <input type="text" id="coupon-form-code" placeholder="Ví dụ: WINTER2026" required style="text-transform:uppercase;">
        </div>
        <div style="display:grid; grid-template-columns:1.2fr 1fr; gap:12px;">
          <div class="admin-form-group">
            <label>Kiểu giảm giá:</label>
            <select id="coupon-form-type" onchange="const sym = this.value === 'percent' ? '%' : 'đ'; document.getElementById('coupon-val-symbol').textContent = sym;">
              <option value="flat">Số tiền cố định (đ)</option>
              <option value="percent">Phần trăm (%)</option>
            </select>
          </div>
          <div class="admin-form-group">
            <label>Giá trị giảm:</label>
            <div style="position:relative;">
              <input type="number" id="coupon-form-value" value="20000" required min="1" style="padding-right:30px;">
              <span id="coupon-val-symbol" style="position:absolute; right:12px; top:50%; transform:translateY(-50%); color:rgba(255,255,255,0.4); font-size:0.85rem; pointer-events:none;">đ</span>
            </div>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
          <div class="admin-form-group">
            <label>Chi tiêu tối thiểu (đ):</label>
            <input type="number" id="coupon-form-min" value="100000" required min="0">
          </div>
          <div class="admin-form-group">
            <label>Số lượng mã:</label>
            <input type="number" id="coupon-form-qty" value="100" required min="1">
          </div>
        </div>
        <div style="display:flex; gap:12px; justify-content:flex-end; margin-top:10px;">
          <button type="button" class="btn-outline" style="padding:10px 20px;" onclick="document.getElementById('admin-action-form-modal').remove()">Hủy bỏ</button>
          <button type="submit" class="btn-primary" style="padding:10px 24px; border:none; border-radius:4px; font-family: var(--font-main), sans-serif; font-weight:700;">Tạo mã</button>
        </div>
      </form>
    `;
  } else if (actionType === 'post-news') {
    modalTitle = 'Đăng bài viết tin tức mới';
    formBodyHTML = `
      <form onsubmit="window.handleQuickActionSubmit(event, 'post-news')" style="display:flex; flex-direction:column; gap:12px;">
        <div class="admin-form-group">
          <label>Tiêu đề bài viết:</label>
          <input type="text" id="news-form-title" placeholder="Nhập tiêu đề hấp dẫn..." required>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:12px;">
          <div class="admin-form-group">
            <label>Chuyên mục (Tag):</label>
            <select id="news-form-tag">
              <option value="Tin nổi bật">Tin nổi bật</option>
              <option value="Review">Review</option>
              <option value="Khuyến mãi">Khuyến mãi</option>
              <option value="Update">Update</option>
              <option value="Tips">Tips</option>
              <option value="Game Review">Game Review</option>
            </select>
          </div>
          <div class="admin-form-group">
            <label>Tác giả:</label>
            <input type="text" id="news-form-author" value="Admin" required>
          </div>
        </div>
        <div class="admin-form-group">
          <label>Tóm tắt bài viết (Excerpt):</label>
          <textarea id="news-form-excerpt" rows="2" placeholder="Tóm tắt ngắn gọn nội dung hiển thị..." required style="resize:none; line-height:1.4;"></textarea>
        </div>
        <div class="admin-form-group">
          <label>URL hình ảnh ảnh đại diện:</label>
          <input type="text" id="news-form-img" value="images/bg2.jpg" required>
        </div>
        <div style="display:flex; gap:12px; justify-content:flex-end; margin-top:10px;">
          <button type="button" class="btn-outline" style="padding:10px 20px;" onclick="document.getElementById('admin-action-form-modal').remove()">Hủy bỏ</button>
          <button type="submit" class="btn-primary" style="padding:10px 24px; border:none; border-radius:4px; font-family: var(--font-main), sans-serif; font-weight:700;">Đăng tin</button>
        </div>
      </form>
    `;
  }
  
  const formModalHTML = `
    <div class="popup-overlay open" id="admin-action-form-modal" style="z-index:11000; display:flex; align-items:center; justify-content:center;">
      <div class="popup-box animated-zoom" style="max-width: 500px; width:90%; padding:20px; background:#0c0d12; border:1px solid rgba(255,30,39,0.3); border-radius:10px;">
        <h3 style="border-bottom:1px solid rgba(255,30,39,0.15); padding-bottom:10px; margin-bottom:15px; color:#FF1E27; font-family: var(--font-brand), sans-serif; font-size:1.05rem;"><i class="fas fa-edit"></i> ${modalTitle}</h3>
        <div>${formBodyHTML}</div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', formModalHTML);
};

window.handleQuickActionSubmit = function(event, actionType, editId) {
  event.preventDefault();
  
  if (actionType === 'add-game') {
    const name = document.getElementById('game-form-name').value.trim();
    const genre = document.getElementById('game-form-genre').value;
    const badge = document.getElementById('game-form-badge').value;
    const price = parseInt(document.getElementById('game-form-price').value) || 0;
    const disc = parseInt(document.getElementById('game-form-disc').value) || 0;
    const img = document.getElementById('game-form-img').value.trim();
    const sale = Math.round(price * (1 - disc / 100));
    
    let games = JSON.parse(localStorage.getItem('umia_all_games')) || [];
    
    if (editId) {
      const idx = games.findIndex(g => g.id === editId);
      if (idx !== -1) {
        games[idx].name = name;
        games[idx].genre = genre;
        games[idx].badge = badge;
        games[idx].price = price;
        games[idx].disc = disc;
        games[idx].sale = sale;
        games[idx].img = img;
        
        localStorage.setItem('umia_all_games', JSON.stringify(games));
        window.allGamesData = games;
        
        // sync inside gamesData too if matching name
        let gamesHome = JSON.parse(localStorage.getItem('umia_games_data')) || [];
        const hIdx = gamesHome.findIndex(g => g.name === name);
        if (hIdx !== -1) {
          gamesHome[hIdx].price = price;
          gamesHome[hIdx].disc = disc;
          gamesHome[hIdx].sale = sale;
          gamesHome[hIdx].genre = genre + ' / Action';
          gamesHome[hIdx].img = img;
          localStorage.setItem('umia_games_data', JSON.stringify(gamesHome));
          window.gamesData = gamesHome;
        }
        
        umiaNotify.toast(`✏️ Đã cập nhật game [${name}] thành công!`, 'success');
      }
    } else {
      const newId = games.length > 0 ? Math.max(...games.map(g => g.id)) + 1 : 201;
      const newGame = {
        id: newId,
        name,
        genre,
        tags: [genre],
        price,
        sale,
        disc,
        rating: 5,
        img,
        badge
      };
      
      games.push(newGame);
      localStorage.setItem('umia_all_games', JSON.stringify(games));
      window.allGamesData = games;
      umiaNotify.toast(`🎮 Đã thêm game [${name}] vào danh mục bán!`, 'success');
    }
    
    document.getElementById('admin-action-form-modal').remove();
    window.switchAdminSidebar(window.currentAdminTab || 'games');
    
  } else if (actionType === 'create-coupon') {
    const code = document.getElementById('coupon-form-code').value.toUpperCase().replace(/\s/g, '');
    const type = document.getElementById('coupon-form-type').value;
    const value = parseInt(document.getElementById('coupon-form-value').value) || 0;
    const minSpend = parseInt(document.getElementById('coupon-form-min').value) || 0;
    const qty = parseInt(document.getElementById('coupon-form-qty').value) || 100;
    
    const coupons = JSON.parse(localStorage.getItem('umia_coupons')) || [];
    if (coupons.some(c => c.code === code)) {
      umiaNotify.alert('Mã Code Tồn Tại', 'Mã coupon giảm giá này đã tồn tại trên hệ thống!');
      return;
    }
    
    const newCoupon = {
      code,
      value,
      type,
      minSpend,
      qty,
      used: 0,
      status: 'Hoạt động'
    };
    
    coupons.push(newCoupon);
    localStorage.setItem('umia_coupons', JSON.stringify(coupons));
    umiaNotify.toast(`🎟️ Đã tạo thành công mã giảm giá ${code}!`, 'success');
    
    document.getElementById('admin-action-form-modal').remove();
    window.switchAdminSidebar(window.currentAdminTab === 'dashboard' ? 'dashboard' : 'discounts');
    
  } else if (actionType === 'post-news') {
    const title = document.getElementById('news-form-title').value.trim();
    const tag = document.getElementById('news-form-tag').value;
    const author = document.getElementById('news-form-author').value.trim();
    const excerpt = document.getElementById('news-form-excerpt').value.trim();
    const img = document.getElementById('news-form-img').value.trim();
    const date = new Date().toLocaleDateString('vi-VN');
    
    const news = JSON.parse(localStorage.getItem('umia_news_data')) || [];
    const newPost = {
      tag,
      title,
      excerpt,
      date,
      author,
      views: '0',
      img
    };
    
    news.push(newPost);
    localStorage.setItem('umia_news_data', JSON.stringify(news));
    window.newsData = news;
    umiaNotify.toast(`📰 Đã đăng tải bài viết mới thành công!`, 'success');
    
    document.getElementById('admin-action-form-modal').remove();
    window.switchAdminSidebar(window.currentAdminTab === 'dashboard' ? 'dashboard' : 'news');
  }
};

window.adminEditGame = function(gameId) {
  window.showQuickActionForm('add-game', gameId);
};

window.adminDeleteGame = function(gameId) {
  umiaNotify.confirm(
    'Xóa game khỏi cửa hàng',
    'Bạn có chắc chắn muốn xóa game này khỏi danh mục bán?',
    () => {
      let games = JSON.parse(localStorage.getItem('umia_all_games')) || [];
      games = games.filter(g => g.id !== gameId);
      localStorage.setItem('umia_all_games', JSON.stringify(games));
      
      let gamesHome = JSON.parse(localStorage.getItem('umia_games_data')) || [];
      gamesHome = gamesHome.filter(g => g.id !== gameId);
      localStorage.setItem('umia_games_data', JSON.stringify(gamesHome));
      
      window.allGamesData = games;
      window.gamesData = gamesHome;
      
      umiaNotify.toast('🗑️ Đã xóa game khỏi cửa hàng thành công!', 'success');
      window.switchAdminSidebar('games');
    }
  );
};

window.filterAdminGames = function(query) {
  const q = query.toLowerCase().trim();
  const rows = document.querySelectorAll('#admin-games-table tbody tr');
  rows.forEach(row => {
    const title = row.querySelector('td:nth-child(2)').innerText.toLowerCase();
    const genre = row.querySelector('td:nth-child(3)').innerText.toLowerCase();
    if (title.includes(q) || genre.includes(q)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
};

window.filterAdminOrders = function(query) {
  const q = query.toLowerCase().trim();
  const rows = document.querySelectorAll('#admin-orders-table tbody tr');
  rows.forEach(row => {
    const code = row.querySelector('td:nth-child(1)').innerText.toLowerCase();
    const customer = row.querySelector('td:nth-child(2)').innerText.toLowerCase();
    const game = row.querySelector('td:nth-child(3)').innerText.toLowerCase();
    if (code.includes(q) || customer.includes(q) || game.includes(q)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
};

window.adminDeleteOrder = function(username, keyGame) {
  umiaNotify.confirm(
    'Hủy đơn hàng',
    'Bạn có chắc chắn muốn hủy đơn hàng này và xóa CD-Key tương ứng?',
    () => {
      const users = authManager.getUsers();
      const index = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
      if (index !== -1) {
        users[index].purchaseHistory = (users[index].purchaseHistory || []).filter(item => item.keyGame !== keyGame);
        localStorage.setItem('umia_users', JSON.stringify(users));
        
        const currentUser = authManager.getCurrentUser();
        if (currentUser && currentUser.username.toLowerCase() === username.toLowerCase()) {
          currentUser.purchaseHistory = users[index].purchaseHistory;
          localStorage.setItem('umia_current_user', JSON.stringify(currentUser));
        }
        
        umiaNotify.toast('🗑️ Đã hủy đơn hàng thành công!', 'success');
        window.switchAdminSidebar('orders');
      }
    }
  );
};

window.adminToggleCouponStatus = function(idx) {
  const coupons = JSON.parse(localStorage.getItem('umia_coupons')) || [];
  if (coupons[idx]) {
    coupons[idx].status = coupons[idx].status === 'Hoạt động' ? 'Tắt' : 'Hoạt động';
    localStorage.setItem('umia_coupons', JSON.stringify(coupons));
    umiaNotify.toast(`🎟️ Đã thay đổi trạng thái của mã ${coupons[idx].code}`, 'success');
    window.switchAdminSidebar('discounts');
  }
};

window.adminDeleteCoupon = function(idx) {
  umiaNotify.confirm('Xóa mã giảm giá', 'Bạn có chắc muốn xóa mã giảm giá này?', () => {
    const coupons = JSON.parse(localStorage.getItem('umia_coupons')) || [];
    coupons.splice(idx, 1);
    localStorage.setItem('umia_coupons', JSON.stringify(coupons));
    umiaNotify.toast('🗑️ Đã xóa mã giảm giá thành công!', 'success');
    window.switchAdminSidebar('discounts');
  });
};

window.adminDeleteNews = function(idx) {
  umiaNotify.confirm('Xóa bài viết', 'Bạn có chắc chắn muốn xóa bài viết này?', () => {
    const news = JSON.parse(localStorage.getItem('umia_news_data')) || [];
    news.splice(idx, 1);
    localStorage.setItem('umia_news_data', JSON.stringify(news));
    window.newsData = news;
    umiaNotify.toast('🗑️ Đã xóa bài viết thành công!', 'success');
    window.switchAdminSidebar('news');
  });
};

window.adminReplySupport = function(idx) {
  const support = JSON.parse(localStorage.getItem('umia_support_requests')) || [];
  const ticket = support[idx];
  if (!ticket) return;
  
  umiaNotify.prompt(
    'Trả Lời Hỗ Trợ',
    `Yêu cầu từ: <b>${ticket.sender}</b> (${ticket.email})<br>Nội dung: <i>"${ticket.desc}"</i><br><br>Nhập tin nhắn phản hồi của bạn:`,
    '',
    (reply) => {
      if (reply === null || reply.trim() === '') return;
      
      ticket.status = 'Đã trả lời';
      localStorage.setItem('umia_support_requests', JSON.stringify(support));
      umiaNotify.alert('Đã gửi phản hồi ✉️', `Hệ thống đã gửi câu trả lời của bạn tới email ${ticket.email} thành công!`);
      window.switchAdminSidebar('support');
    },
    null,
    { isTextArea: true }
  );
};

window.adminDeleteSupport = function(idx) {
  umiaNotify.confirm('Xóa yêu cầu', 'Bạn có chắc chắn muốn xóa yêu cầu hỗ trợ này?', () => {
    const support = JSON.parse(localStorage.getItem('umia_support_requests')) || [];
    support.splice(idx, 1);
    localStorage.setItem('umia_support_requests', JSON.stringify(support));
    umiaNotify.toast('🗑️ Đã xóa yêu cầu thành công!', 'success');
    window.switchAdminSidebar('support');
  });
};

window.adminAddKeys = function(gameId, gameName) {
  umiaNotify.prompt(
    'Nhập Thêm Key Game',
    `Nhập các mã CD-KEY cho game <b>${gameName}</b> (Mỗi mã key trên một dòng):`,
    '',
    (inputText) => {
      if (inputText === null || inputText.trim() === '') return;
      
      const newKeys = inputText.split('\n')
        .map(k => k.trim())
        .filter(k => k.length > 0);
        
      if (newKeys.length === 0) return;
      
      const inventory = JSON.parse(localStorage.getItem('umia_keys_inventory')) || {};
      if (!inventory[gameId]) {
        inventory[gameId] = [];
      }
      inventory[gameId] = inventory[gameId].concat(newKeys);
      localStorage.setItem('umia_keys_inventory', JSON.stringify(inventory));
      
      umiaNotify.toast(`🔑 Đã nhập thành công ${newKeys.length} key vào kho!`, 'success');
      window.switchAdminSidebar('keys');
    },
    null,
    { isTextArea: true, placeholder: 'STEAM-KEY-1111\nSTEAM-KEY-2222\nSTEAM-KEY-3333' }
  );
};

window.adminViewKeys = function(gameId, gameName) {
  const inventory = JSON.parse(localStorage.getItem('umia_keys_inventory')) || {};
  const keys = inventory[gameId] || [];
  
  if (keys.length === 0) {
    umiaNotify.alert(`Kho Key: ${gameName}`, 'Kho hiện tại trống rỗng. Hãy thêm key mới!');
    return;
  }
  
  const keysListHTML = keys.map((k, i) => `<div>${i + 1}. <code style="color:var(--neon-cyan);">${k}</code></div>`).join('');
  umiaNotify.alert(
    `Danh sách Key: ${gameName} (${keys.length} key)`,
    `<div style="max-height: 250px; overflow-y: auto; text-align: left; background: rgba(0,0,0,0.3); padding: 10px; border-radius: 6px; font-family: monospace;">${keysListHTML}</div>`
  );
};

window.adminToggleReview = function(idx) {
  const reviews = JSON.parse(localStorage.getItem('umia_reviews_data')) || [];
  if (reviews[idx]) {
    reviews[idx].status = reviews[idx].status === 'Hiển thị' ? 'Chờ duyệt' : 'Hiển thị';
    localStorage.setItem('umia_reviews_data', JSON.stringify(reviews));
    umiaNotify.toast(`⭐ Đã cập nhật trạng thái đánh giá`, 'success');
    window.switchAdminSidebar('reviews');
  }
};

window.filterAdminUsers = function() {
  const query = document.getElementById('admin-user-search').value.toLowerCase().trim();
  const rows = document.querySelectorAll('.admin-table tbody tr');
  rows.forEach(row => {
    const fullnameEl = row.querySelector('.admin-user-fullname');
    const usernameEl = row.querySelector('.admin-user-username');
    if (!fullnameEl || !usernameEl) return;
    
    const fullname = fullnameEl.innerText.toLowerCase();
    const username = usernameEl.innerText.toLowerCase();
    if (fullname.includes(query) || username.includes(query)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
};

window.filterAdminTransactions = function() {
  const query = document.getElementById('admin-tx-search').value.toLowerCase().trim();
  const rows = document.querySelectorAll('.admin-table tbody tr');
  rows.forEach(row => {
    const customerEl = row.querySelector('.admin-tx-customer');
    const gameEl = row.querySelector('.admin-tx-game');
    if (!customerEl || !gameEl) return;
    
    const customer = customerEl.innerText.toLowerCase();
    const game = gameEl.innerText.toLowerCase();
    if (customer.includes(query) || game.includes(query)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
};

window.adminEditBalance = function(username) {
  umiaNotify.prompt(
    'Cập Nhật Số Dư',
    `Nhập số tiền muốn nạp hoặc thay đổi cho người dùng <b>[${username}]</b> (Ví dụ: 100000 hoặc -50000 để trừ):`,
    "100000",
    (amountStr) => {
      if (amountStr === null || amountStr.trim() === '') return;
      const amount = parseInt(amountStr);
      if (isNaN(amount)) {
        umiaNotify.alert('Lỗi Số Tiền', 'Số tiền nạp hoặc trừ không hợp lệ! Vui lòng nhập đúng định dạng số.');
        return;
      }

      if (typeof authManager === 'undefined') return;
      const users = authManager.getUsers();
      const index = users.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
      if (index !== -1) {
        users[index].balance += amount;
        if (users[index].balance < 0) users[index].balance = 0;
        localStorage.setItem('umia_users', JSON.stringify(users));
        
        // Đồng bộ nếu đây là user hiện tại (ví dụ để kiểm tra)
        const currentUser = authManager.getCurrentUser();
        if (currentUser && currentUser.username.toLowerCase() === username.toLowerCase()) {
          currentUser.balance = users[index].balance;
          localStorage.setItem('umia_current_user', JSON.stringify(currentUser));
        }

        umiaNotify.toast(`💰 Đã cập nhật số dư cho ${username}: ${amount > 0 ? '+' : ''}${amount.toLocaleString('vi-VN')}đ`, 'success');
        switchAdminTab('users');
      }
    }
  );
};

window.adminDeleteUser = function(username) {
  umiaNotify.confirm(
    'Xác nhận xóa tài khoản',
    `Bạn có chắc chắn muốn xóa tài khoản <span style="color:var(--neon-cyan); font-weight:bold;">${username}</span> khỏi hệ thống? Tất cả thư viện game và số dư của tài khoản này sẽ bị xóa vĩnh viễn.`,
    () => {
      if (typeof authManager === 'undefined') return;
      let users = authManager.getUsers();
      users = users.filter(u => u.username.toLowerCase() !== username.toLowerCase());
      localStorage.setItem('umia_users', JSON.stringify(users));
      umiaNotify.toast(`🗑️ Đã xóa tài khoản ${username} thành công!`, 'success');
      switchAdminTab('users');
    }
  );
};

window.adminImpersonate = function(username) {
  if (typeof authManager === 'undefined') return;
  const users = authManager.getUsers();
  const targetUser = users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (!targetUser) {
    umiaNotify.alert('Lỗi Tìm Kiếm', 'Không tìm thấy người dùng trên hệ thống!');
    return;
  }

  // Backup current admin
  const currentAdmin = localStorage.getItem('umia_current_user');
  localStorage.setItem('umia_admin_backup', currentAdmin);

  // Set current user to member
  localStorage.setItem('umia_current_user', JSON.stringify(targetUser));

  if (typeof umiaNotify !== 'undefined' && umiaNotify.toast) {
    umiaNotify.toast(`🔑 Đang giả lập truy cập tài khoản ${targetUser.fullname}...`, 'success');
  } else {
    umiaNotify.alert('Giả Lập Truy Cập', `Đang giả lập truy cập tài khoản ${targetUser.fullname}...`);
  }
  
  setTimeout(() => {
    window.location.reload();
  }, 1000);
};

window.adminResetDatabase = function() {
  umiaNotify.confirm(
    'Reset Cơ Sở Dữ Liệu',
    'Hành động này sẽ xóa toàn bộ người dùng thường và các giao dịch. Bạn có chắc chắn muốn thực hiện?',
    () => {
      localStorage.setItem('umia_users', JSON.stringify([]));
      umiaNotify.toast('🧹 Đã xóa sạch dữ liệu người dùng!', 'success');
      switchAdminTab('system');
    }
  );
};

window.adminGenerateMockData = function() {
  const mockUsers = [
    {
      fullname: 'Nguyễn Văn Hùng',
      username: 'hungnv',
      email: 'hungnv@gmail.com',
      password: '123',
      balance: 150000,
      purchaseHistory: [
        {
          id: 'game-1',
          name: 'Cyberpunk 2077',
          price: 590000,
          quantity: 1,
          date: '12/06/2026 14:30:22',
          keyGame: 'UMIA-CYBER-PUNK-2077'
        }
      ]
    },
    {
      fullname: 'Lê Thị Mai',
      username: 'maile',
      email: 'maile@hotmail.com',
      password: '123',
      balance: 320000,
      purchaseHistory: [
        {
          id: 'game-2',
          name: 'Elden Ring',
          price: 800000,
          quantity: 1,
          date: '13/06/2026 09:15:44',
          keyGame: 'UMIA-ELDEN-RING-SOUL'
        }
      ]
    }
  ];
  
  localStorage.setItem('umia_users', JSON.stringify(mockUsers));
  umiaNotify.toast('✨ Đã sinh dữ liệu người dùng thử nghiệm thành công!', 'success');
  switchAdminTab('stats');
};

function injectAdminThemeStyles() {
  const styleId = 'admin-theme-styles';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      :root {
        --neon-blue: #FF1E27 !important;
        --neon-cyan: #FF414D !important;
        --accent: #ff0055 !important;
        --purple: #8B0000 !important;
        --glow-blue: 0 0 16px rgba(255, 30, 39, 0.55) !important;
        --glow-purple: 0 0 16px rgba(139, 0, 0, 0.55) !important;
        --glow-cyan: 0 0 16px rgba(255, 65, 77, 0.55) !important;
        --border: rgba(255, 30, 39, 0.18) !important;
      }

      /* Custom Admin Upgraded Styles */
      .admin-custom-header {
        background: #0d0e12;
        border-bottom: 1px solid rgba(255, 30, 39, 0.25);
      }
      .admin-header-nav-item {
        color: rgba(255,255,255,0.7);
        font-family: var(--font-main), sans-serif;
        text-decoration: none;
        padding: 5px 12px;
        border-radius: 4px;
        transition: all 0.2s;
        font-weight: 600;
        font-size: 0.85rem;
      }
      .admin-header-nav-item:hover {
        color: #FF1E27 !important;
        background: rgba(255, 30, 39, 0.05);
      }
      .admin-header-nav-item.active {
        color: #fff !important;
        background: #FF1E27 !important;
        box-shadow: 0 0 10px rgba(255, 30, 39, 0.3);
      }
      .admin-sidebar-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 15px;
        color: rgba(255, 255, 255, 0.7);
        text-decoration: none;
        font-size: 0.85rem;
        font-weight: 500;
        border-radius: 6px;
        transition: all 0.25s;
        margin-bottom: 3px;
        border-left: 2px solid transparent;
      }
      .admin-sidebar-item:hover {
        color: #FF1E27 !important;
        background: rgba(255, 30, 39, 0.05);
        border-left-color: rgba(255, 30, 39, 0.5);
        padding-left: 18px;
      }
      .admin-sidebar-item.active {
        color: #fff !important;
        background: rgba(255, 30, 39, 0.15) !important;
        border-left-color: #FF1E27 !important;
        font-weight: 700;
        text-shadow: 0 0 8px rgba(255,30,39,0.3);
        box-shadow: inset 3px 0 0 0 #FF1E27 !important;
      }
      .admin-sidebar-item .icon {
        font-size: 1.05rem;
      }
      .admin-sec-title {
        font-family: var(--font-brand), sans-serif;
        font-size: 1rem;
        font-weight: 700;
        color: #fff;
        margin-bottom: 15px;
        margin-top: 10px;
        border-left: 3px solid #FF1E27;
        padding-left: 10px;
        letter-spacing: 0.5px;
        text-shadow: 0 0 8px rgba(255, 30, 39, 0.2);
      }
      .admin-chart-tab-btn {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.7);
        padding: 5px 12px;
        border-radius: 4px;
        font-size: 0.75rem;
        cursor: pointer;
        transition: all 0.25s;
        font-family: var(--font-main), sans-serif;
        font-weight: 600;
      }
      .admin-chart-tab-btn:hover {
        border-color: #FF1E27;
        color: #FF1E27;
      }
      .admin-chart-tab-btn.active {
        background: #FF1E27;
        border-color: #FF1E27;
        color: #fff;
        box-shadow: 0 0 10px rgba(255, 30, 39, 0.35);
      }
      .quick-action-btn {
        flex: 1;
        background: rgba(255, 30, 39, 0.05);
        border: 1px solid rgba(255, 30, 39, 0.25);
        color: #FF1E27;
        padding: 14px 20px;
        border-radius: 8px;
        font-family: var(--font-main), sans-serif;
        font-weight: 700;
        font-size: 0.9rem;
        cursor: pointer;
        transition: all 0.3s;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .quick-action-btn:hover {
        background: #FF1E27;
        color: #fff;
        box-shadow: 0 0 15px rgba(255, 30, 39, 0.45);
        transform: translateY(-2px);
      }
      .quick-action-btn:active {
        transform: translateY(0);
      }
      .admin-table {
        width: 100%;
        border-collapse: collapse;
        font-family: var(--font-main), sans-serif;
        font-size: 0.85rem;
        color: #fff;
      }
      .admin-table th {
        background: rgba(255, 255, 255, 0.03);
        border-bottom: 1px solid rgba(255, 30, 39, 0.2);
        padding: 10px 12px;
        font-weight: 700;
        text-align: left;
        color: rgba(255,255,255,0.8);
      }
      .admin-table td {
        padding: 10px 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        vertical-align: middle;
      }
      .admin-table tbody tr:hover {
        background: rgba(255, 30, 39, 0.03) !important;
      }
      .admin-widget-card {
        transition: all 0.3s;
      }
      .admin-widget-card:hover {
        border-color: rgba(255, 30, 39, 0.25) !important;
        background: rgba(255, 30, 39, 0.02) !important;
      }
      .admin-form-group {
        margin-bottom: 15px;
        text-align: left;
      }
      .admin-form-group label {
        display: block;
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 6px;
        font-weight: 600;
      }
      .admin-form-group input, .admin-form-group select, .admin-form-group textarea {
        width: 100%;
        padding: 10px 12px;
        background: rgba(18, 19, 26, 0.8);
        border: 1px solid rgba(255, 30, 39, 0.2);
        border-radius: 6px;
        color: #fff;
        font-size: 0.85rem;
        font-family: var(--font-main), sans-serif;
        outline: none;
        transition: border-color 0.25s;
      }
      .admin-form-group input:focus, .admin-form-group select:focus, .admin-form-group textarea:focus {
        border-color: #FF1E27;
        box-shadow: 0 0 8px rgba(255, 30, 39, 0.25);
      }

      /* Webkit scrollbars */
      ::-webkit-scrollbar-thumb {
        background: rgba(255, 30, 39, 0.45) !important;
      }
      .gdp-popup::-webkit-scrollbar-thumb {
        background: rgba(255, 30, 39, 0.45) !important;
      }
      * {
        scrollbar-color: rgba(255, 30, 39, 0.45) transparent !important;
      }

      /* Logo SVG */
      .logo-img, .logo img, .footer-logo img {
        filter: drop-shadow(0 0 8px rgba(255, 30, 39, 0.65)) hue-rotate(155deg) saturate(2.5) brightness(1) !important;
      }

      /* Cập nhật các logo text và logo icon sang màu đỏ neon */
      .logo, .navbar-brand, .popup-logo {
        color: #fff !important;
      }
      .logo .neon, .navbar-brand .neon, .popup-logo .neon {
        color: #FF1E27 !important;
        text-shadow: 0 0 10px rgba(255, 30, 39, 0.6) !important;
      }
      .logo-icon, .navbar-brand i, .popup-logo i {
        color: #FF1E27 !important;
        text-shadow: 0 0 10px rgba(255, 30, 39, 0.6) !important;
      }

      /* Hardcoded blue button/element overrides */
      .btn-neon {
        background: rgba(255, 30, 39, 0.15) !important;
        border: 1px solid rgba(255, 30, 39, 0.4) !important;
        color: #FF1E27 !important;
        box-shadow: 0 0 20px rgba(255, 30, 39, 0.35) !important;
      }
      .btn-neon:hover {
        box-shadow: 0 0 30px rgba(255, 30, 39, 0.6) !important;
        background: rgba(255, 30, 39, 0.25) !important;
      }
      .btn-primary:hover {
        box-shadow: 0 0 45px rgba(255, 30, 39, 0.7) !important;
      }
      .btn-buy:hover {
        box-shadow: 0 0 24px rgba(255, 30, 39, 0.6) !important;
      }
      .btn-outline {
        border-color: rgba(255, 30, 39, 0.3) !important;
      }
      .btn-outline:hover {
        background: rgba(255, 30, 39, 0.15) !important;
      }
      .back-top:hover {
        box-shadow: 0 0 30px rgba(255, 30, 39, 0.7) !important;
      }
      .search-item:hover {
        background: rgba(255, 30, 39, 0.12) !important;
      }
      .typing-cursor::after {
        color: #FF1E27 !important;
        text-shadow: 0 0 40px rgba(255, 30, 39, 0.5) !important;
      }
      .hero-badge {
        background: rgba(255, 30, 39, 0.12) !important;
        border: 1px solid rgba(255, 30, 39, 0.35) !important;
      }
      .section-tag {
        background: rgba(255, 30, 39, 0.12) !important;
        border: 1px solid rgba(255, 30, 39, 0.3) !important;
      }
      .game-badge.new-badge {
        background: linear-gradient(135deg, #FF1E27, #8B0000) !important;
      }
      .game-card:hover {
        box-shadow: 0 24px 56px rgba(0,0,0,0.55), 0 0 16px rgba(255, 30, 39, 0.55) !important;
      }
      .gallery-item:hover {
        box-shadow: 0 12px 40px rgba(0,0,0,0.5), 0 0 16px rgba(255, 30, 39, 0.55) !important;
      }
      .feature-card:hover {
        box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 16px rgba(255, 30, 39, 0.55) !important;
      }
      .support-card:hover {
        box-shadow: 0 16px 40px rgba(0,0,0,0.3), 0 0 16px rgba(255, 30, 39, 0.55) !important;
      }
      .support-card .btn-sm:hover {
        box-shadow: 0 0 16px rgba(255, 30, 39, 0.55) !important;
      }
      .support-stat-val.blue {
        color: #FF1E27 !important;
        text-shadow: 0 0 10px rgba(255, 30, 39, 0.4) !important;
      }
      .support-stat-val.cyan {
        color: #FF414D !important;
        text-shadow: 0 0 10px rgba(255, 65, 77, 0.4) !important;
      }
      .chat-channel-btn.livechat i {
        color: #FF414D !important;
      }
      .floating-chat-trigger {
        background: #FF1E27 !important;
        box-shadow: 0 5px 20px rgba(255, 30, 39, 0.4) !important;
      }
      .floating-chat-trigger:hover {
        box-shadow: 0 8px 25px rgba(255, 30, 39, 0.5) !important;
      }
      .pulse-ring {
        border: 2px solid #FF1E27 !important;
      }
      .contact-map-placeholder i, .contact-item i {
        color: #FF1E27 !important;
      }
      
      /* Detail Popup / Modals */
      .popup-box {
        box-shadow: 0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255, 30, 39, 0.08) !important;
      }
      .gdp-popup {
        box-shadow: 0 30px 80px rgba(0,0,0,0.7), 0 0 60px rgba(255, 30, 39, 0.08) !important;
      }
      .gdp-tag {
        background: rgba(255, 30, 39, 0.1) !important;
        border: 1px solid rgba(255, 30, 39, 0.25) !important;
      }
      .gdp-price-wrap {
        border-color: rgba(255, 30, 39, 0.3) !important;
      }
      .gdp-price-wrap .btn-buy {
        background: #FF1E27 !important;
      }
      .gdp-price-wrap .btn-buy:hover {
        box-shadow: 0 0 24px rgba(255, 30, 39, 0.6) !important;
      }
      .gdp-req-col.gdp-req-rec {
        border-color: rgba(255, 30, 39, 0.2) !important;
      }
      .gdp-features-list li:hover {
        background: rgba(255, 30, 39, 0.08) !important;
      }
      .chatbot-header {
        background: #FF1E27 !important;
        box-shadow: 0 0 25px rgba(255, 30, 39, 0.3) !important;
      }
      .chatbot-input input:focus {
        border-color: #FF1E27 !important;
      }
      .chatbot-send-btn {
        color: #FF1E27 !important;
      }
      .chatbot-trigger {
        background: #FF1E27 !important;
        box-shadow: 0 5px 20px rgba(255, 30, 39, 0.4) !important;
      }
      .chatbot-trigger:hover {
        box-shadow: 0 8px 25px rgba(255, 30, 39, 0.5) !important;
      }
    `;
    document.head.appendChild(style);
  }
}

window.triggerOnlineCountUpdate = function(count) {
  window.onlineUsersCount = count;
  const el = document.getElementById('admin-online-counter');
  if (el) {
    el.innerHTML = count;
    // Hiệu ứng nhấp nháy/pulse nhỏ cực đẹp khi số lượng thay đổi
    el.style.transform = 'scale(1.22)';
    el.style.textShadow = '0 0 15px var(--neon-cyan)';
    setTimeout(() => {
      el.style.transform = 'scale(1)';
      el.style.textShadow = 'none';
    }, 200);
  }
};