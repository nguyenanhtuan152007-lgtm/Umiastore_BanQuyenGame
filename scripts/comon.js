/* === LOGIC DÙNG CHUNG CHO CẢ WEBSITE (comon.js) === */

window.getGameStock = function(gameId) {
  const inventory = JSON.parse(localStorage.getItem('umia_keys_inventory'));
  if (!inventory) {
    const initialInventory = {
      "1": ["STEAM-CP77-AAAA-1111", "STEAM-CP77-BBBB-2222", "STEAM-CP77-CCCC-3333"],
      "2": ["STEAM-ER-AAAA-1111", "STEAM-ER-BBBB-2222", "STEAM-ER-CCCC-3333"],
      "3": ["STEAM-RDR2-AAAA-1111", "STEAM-RDR2-BBBB-2222"],
      "4": ["STEAM-GOW-AAAA-1111", "STEAM-GOW-BBBB-2222"],
      "5": ["STEAM-HW-AAAA-1111", "STEAM-HW-BBBB-2222"],
      "6": ["STEAM-CS2-AAAA-1111", "STEAM-CS2-BBBB-2222", "STEAM-CS2-CCCC-3333"],
      "7": ["STEAM-SF-AAAA-1111", "STEAM-SF-BBBB-2222"],
      "8": ["STEAM-BG3-AAAA-1111", "STEAM-BG3-BBBB-2222", "STEAM-BG3-CCCC-3333"],
      "9": ["STEAM-AW2-AAAA-1111"],
      "10": ["STEAM-ACM-AAAA-1111"]
    };
    localStorage.setItem('umia_keys_inventory', JSON.stringify(initialInventory));
    return initialInventory[gameId] ? initialInventory[gameId].length : 0;
  }
  return inventory[gameId] ? inventory[gameId].length : 0;
};

document.addEventListener('DOMContentLoaded', () => {
  // 0. Giao diện tùy chỉnh của Admin và trình xử lý mạo danh (Impersonation Mode)
  const currentUser = JSON.parse(localStorage.getItem('umia_current_user')) || null;
  const isAdmin = currentUser && currentUser.role === 'admin';

  if (isAdmin) {
    document.body.classList.add('is-admin');
    const adminStyle = document.createElement('style');
    adminStyle.textContent = `
      body.is-admin .btn-buy,
      body.is-admin .ag-btn-buy,
      body.is-admin .btn-buy-hero,
      body.is-admin .gdp-btn-buy,
      body.is-admin .gdp-btn-buy-now,
      body.is-admin .cart-toggle-header,
      body.is-admin .cart-toggle,
      body.is-admin .cart-sidebar,
      body.is-admin .cart-overlay {
        display: none !important;
      }
    `;
    document.head.appendChild(adminStyle);
  }

  const adminBackup = localStorage.getItem('umia_admin_backup');
  if (adminBackup) {
    const banner = document.createElement('div');
    banner.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      background: rgba(255, 30, 39, 0.95);
      color: #fff;
      text-align: center;
      padding: 10px 20px;
      font-size: 0.9rem;
      font-weight: bold;
      z-index: 10000000;
      box-shadow: 0 4px 15px rgba(255, 30, 39, 0.4);
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
      font-family: system-ui, -apple-system, sans-serif;
    `;
    
    banner.innerHTML = `
      <span>⚠️ Đang truy cập dưới quyền tài khoản: <strong style="text-decoration: underline;">${currentUser ? currentUser.fullname : ''}</strong> (${currentUser ? currentUser.username : ''})</span>
      <button id="btn-restore-admin" style="
        background: #fff;
        color: #ff1e27;
        border: none;
        padding: 5px 15px;
        font-size: 0.8rem;
        font-weight: 800;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.2s;
        text-transform: uppercase;
      ">Quay lại Admin</button>
    `;
    
    document.body.appendChild(banner);
    document.body.style.paddingTop = '42px';
    
    const btn = banner.querySelector('#btn-restore-admin');
    btn.addEventListener('mouseenter', () => { btn.style.background = '#ffe5e6'; });
    btn.addEventListener('mouseleave', () => { btn.style.background = '#fff'; });
    btn.addEventListener('click', () => {
      const backup = localStorage.getItem('umia_admin_backup');
      if (backup) {
        localStorage.setItem('umia_current_user', backup);
        localStorage.removeItem('umia_admin_backup');
        window.location.reload();
      }
    });
  }

  // 1. Màn hình chờ khi tải trang (Loading Screen)
  const loader = document.getElementById('loading-screen');
  if (loader) {
    window.addEventListener('load', () => {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 500);
    });
  }

  // 2. Thanh tiến trình cuộn trang (Scroll Progress Bar)
  const scrollBar = document.getElementById('scroll-progress');
  if (scrollBar) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      scrollBar.style.width = (scroll * 100) + '%';
    });
  }

  // 3. Hamburger Menu trên Header
  const hamburger = document.getElementById('hamburger');
  const navbar = document.getElementById('navbar');
  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      navbar.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
  }

  // Bật/tắt menu dropdown trên phiên bản di động (Mobile Dropdown Menu)
  const dropdownLink = document.querySelector('.nav-dropdown > .nav-link');
  if (dropdownLink) {
    dropdownLink.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const parent = this.parentElement;
        parent.classList.toggle('active-mobile');
      }
    });
  }

  // 4. Quay lại đầu trang (Back To Top)
  const backTop = document.getElementById('back-top');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('visible', window.scrollY > 300);
    });
    backTop.addEventListener('click', () => window.scrollTo({top: 0, behavior:'smooth'}));
  }

  /* --------------------------------------------
     5. LOGIC CHATBOT TỰ ĐỘNG UMIABOT
     --------------------------------------------- */
  const chatToggleBtn = document.getElementById('chat-toggle-btn');
  const chatContainer = document.getElementById('chatbot-container');
  const chatCloseBtn  = document.getElementById('chat-close-btn');
  const chatInput     = document.getElementById('chat-input');
  const chatSendBtn   = document.getElementById('chat-send-btn');
  const chatMessages  = document.getElementById('chatbot-messages');

  const floatingChatTrigger = document.getElementById('floating-chat-trigger');
  const floatingChatContainer = document.getElementById('floating-chat-container');
  const liveChatBtn = document.getElementById('chat-btn-livechat');

  if (chatContainer) {
    if (chatToggleBtn) {
      chatToggleBtn.addEventListener('click', () => {
        chatContainer.classList.add('show');
        chatToggleBtn.style.transform = 'scale(0)';
      });
    }

    if (chatCloseBtn) {
      chatCloseBtn.addEventListener('click', () => {
        chatContainer.classList.remove('show');
        if (chatToggleBtn) chatToggleBtn.style.transform = 'scale(1)';
        else if (floatingChatTrigger) floatingChatTrigger.style.transform = 'scale(1)';
      });
    }

    if (floatingChatTrigger && floatingChatContainer) {
      // Ẩn nút chat tròn cũ đi nếu có nút menu mới
      if (chatToggleBtn) {
        chatToggleBtn.style.display = 'none';
      }

      floatingChatTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        floatingChatContainer.classList.toggle('open');
      });

      document.addEventListener('click', () => {
        floatingChatContainer.classList.remove('open');
      });

      if (liveChatBtn) {
        liveChatBtn.addEventListener('click', (e) => {
          e.preventDefault();
          floatingChatContainer.classList.remove('open');
          
          // Mở botchat Umiabot cũ từ trong chatbot mới
          chatContainer.classList.add('show');
          floatingChatTrigger.style.transform = 'scale(0)';
        });
      }
      
      // Khi đóng Umiabot, ta cần hiển thị lại nút floating menu mới
      if (chatCloseBtn) {
        chatCloseBtn.addEventListener('click', () => {
          floatingChatTrigger.style.transform = 'scale(1)';
        });
      }
    }

    function addMessage(text, sender) {
      const msgDiv = document.createElement('div');
      msgDiv.classList.add('message', sender === 'user' ? 'user-msg' : 'bot-msg');
      msgDiv.innerHTML = `<p>${text}</p>`;
      chatMessages.appendChild(msgDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBotResponse(userText) {
      const text = userText.toLowerCase();
      if (text.includes('xin chào') || text.includes('hi') || text.includes('hello')) {
        return 'Chào bạn! Mình có thể giúp gì cho bạn?';
      } else if (text.includes('giá') || text.includes('nhiêu')) {
        return 'Bạn có thể xem giá chi tiết của các tựa game tại mục "Tất cả game" nhé. Đang có rất nhiều game giảm giá sốc đó! 😍';
      } else if (text.includes('mua') || text.includes('thanh toán')) {
        return 'Để mua game, bạn cứ chọn game mình thích, ấn "Mua" và làm theo hướng dẫn. Chúng mình hỗ trợ thanh toán qua Momo, VNPay và Thẻ tín dụng nhé.';
      } else if (text.includes('lỗi') || text.includes('không tải được')) {
        return 'Thật xin lỗi vì sự bất tiện này. Bạn có thể gửi email qua contact@umiagame.com hoặc gọi hotline 0901 234 567 để bên mình hỗ trợ ngay nhé!';
      } else if (text.includes('cảm ơn') || text.includes('thanks')) {
        return 'Không có chi! Chúc bạn một ngày chơi game vui vẻ nhé! 🎮';
      } else {
        return 'Xin lỗi, mình mới chỉ là bot tự động nên chưa hiểu ý bạn lắm. Bạn có thể dùng các từ khóa như "Giá", "Mua", "Lỗi" để mình hỗ trợ nhé!';
      }
    }

    function handleSend(forceText) {
      const text = (typeof forceText === 'string') ? forceText : chatInput.value.trim();
      if (text === '') return;
      addMessage(text, 'user');
      chatInput.value = '';
      setTimeout(() => {
        const reply = getBotResponse(text);
        addMessage(reply, 'bot');
      }, 800);
    }

    chatSendBtn.addEventListener('click', () => handleSend());
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });

    const suggestBtns = document.querySelectorAll('.suggest-btn');
    suggestBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        handleSend(this.innerText);
      });
    });
  }

  /* --------------------------------------------
     7. GIỎ HÀNG (CART SYSTEM)
  --------------------------------------------- */

  // Bơm HTML Giỏ hàng vào cuối thẻ <body>
  const cartHTML = `
    <div class="cart-overlay" id="cart-overlay"></div>
    <div class="cart-sidebar" id="cart-sidebar">
      <div class="cart-header">
        <h3><i class="fas fa-shopping-cart"></i> Giỏ Hàng</h3>
        <button id="cart-close"><i class="fas fa-times"></i></button>
      </div>
      <div class="cart-items" id="cart-items"></div>
      <div class="cart-footer">
        <div class="cart-total"><span>Tổng cộng:</span> <strong id="cart-total-price">0đ</strong></div>
        <button class="btn-primary ripple" style="width: 100%; margin-top: 15px;"><i class="fas fa-credit-card"></i> Thanh Toán</button>
      </div>
    </div>
  `;
  if (!isAdmin) {
    document.body.insertAdjacentHTML('beforeend', cartHTML);

    // Thêm nút Giỏ hàng lên thanh Header
    const authButtons = document.querySelector('.auth-buttons');
    if (authButtons) {
      const cartBtn = document.createElement('button');
      cartBtn.className = 'btn-ghost cart-toggle-header';
      cartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> <span class="cart-badge" id="cart-badge">0</span>';
      authButtons.insertBefore(cartBtn, authButtons.firstChild);

      cartBtn.addEventListener('click', () => {
        document.getElementById('cart-sidebar').classList.add('open');
        document.getElementById('cart-overlay').classList.add('open');
      });
    }

    // Xử lý đóng giỏ hàng
    document.getElementById('cart-close').addEventListener('click', closeCart);
    document.getElementById('cart-overlay').addEventListener('click', closeCart);
  }

  function closeCart() {
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('open');
  }

  // Logic quản lý dữ liệu (LocalStorage)
  let cart = JSON.parse(localStorage.getItem('umiagame_cart')) || [];

  window.addToCartGlobal = function(id, name, price, img, silent = false) {
    const stock = window.getGameStock ? window.getGameStock(id) : 999;
    const existing = cart.find(item => item.id == id);
    const currentQty = existing ? existing.quantity : 0;
    
    if (currentQty + 1 > stock) {
      if (typeof umiaNotify !== 'undefined' && umiaNotify.toast) {
        umiaNotify.toast(`🛒 Xin lỗi, game <b>${name}</b> đã hết hàng hoặc không đủ key trong kho!`, 'warning');
      } else {
        alert(`Xin lỗi, game "${name}" đã hết hàng hoặc không đủ key trong kho!`);
      }
      return;
    }

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id, name, price, img, quantity: 1 });
    }
    localStorage.setItem('umiagame_cart', JSON.stringify(cart));
    renderCart();

    if (silent) {
      if (typeof umiaNotify !== 'undefined' && umiaNotify.toast) {
        umiaNotify.toast(`🛒 Đã thêm <b>${name}</b> vào giỏ hàng!`, 'success');
      } else if (typeof showToast === 'function') {
        showToast(`✅ Đã thêm "${name}" vào giỏ hàng!`, 'success');
      }
    } else {
      if (typeof showToast === 'function') {
        showToast(`✅ Đã thêm "${name}" vào giỏ hàng!`, 'success');
      }
      const sidebar = document.getElementById('cart-sidebar');
      const overlay = document.getElementById('cart-overlay');
      if (sidebar) sidebar.classList.add('open');
      if (overlay) overlay.classList.add('open');
    }
  };

  window.updateCartQuantity = function(id, delta) {
    const item = cart.find(i => i.id == id);
    if (item) {
      if (delta > 0) {
        const stock = window.getGameStock ? window.getGameStock(id) : 999;
        if (item.quantity + delta > stock) {
          if (typeof umiaNotify !== 'undefined' && umiaNotify.toast) {
            umiaNotify.toast(`🛒 Xin lỗi, tựa game này đã đạt giới hạn số lượng key hiện có trong kho!`, 'warning');
          } else {
            alert('Xin lỗi, kho hàng không đủ key!');
          }
          return;
        }
      }
      item.quantity += delta;
      if (item.quantity <= 0) cart = cart.filter(i => i.id != id);
      localStorage.setItem('umiagame_cart', JSON.stringify(cart));
      renderCart();
    }
  };

  window.removeFromCart = function(id) {
    cart = cart.filter(i => i.id != id);
    localStorage.setItem('umiagame_cart', JSON.stringify(cart));
    renderCart();
  };

  // Cập nhật giao diện giỏ hàng
  function renderCart() {
    const cartItemsEl = document.getElementById('cart-items');
    const badgeEl     = document.getElementById('cart-badge');
    const totalEl     = document.getElementById('cart-total-price');

    if (!cartItemsEl) return;

    if (badgeEl) badgeEl.textContent = cart.reduce((sum, i) => sum + i.quantity, 0);

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<div class="cart-empty"><i class="fas fa-box-open"></i><p>Giỏ hàng của bạn đang trống</p></div>';
      if (totalEl) totalEl.textContent = '0đ';
      return;
    }

    let total = 0;
    cartItemsEl.innerHTML = cart.map(item => {
      total += item.price * item.quantity;
      return `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div class="cart-item-price">${item.price.toLocaleString('vi-VN')}đ</div>
            <div class="cart-qty">
              <button onclick="updateCartQuantity('${item.id}', -1)"><i class="fas fa-minus"></i></button>
              <span>${item.quantity}</span>
              <button onclick="updateCartQuantity('${item.id}', 1)"><i class="fas fa-plus"></i></button>
            </div>
          </div>
          <button class="cart-remove" onclick="removeFromCart('${item.id}')"><i class="fas fa-trash"></i></button>
        </div>
      `;
    }).join('');

    if (totalEl) totalEl.textContent = total.toLocaleString('vi-VN') + 'đ';
  }

  // Khởi tạo hiển thị giỏ hàng
  renderCart();

  // Khởi tạo hệ thống Pusher theo dõi người dùng online thực tế
  loadRealtimeSystem();
}); // Kết thúc DOMContentLoaded

/* --------------------------------------------
   6. CHỨC NĂNG POPUP (Áp dụng cho mọi trang)
--------------------------------------------- */
function openPopup(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closePopup(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Đóng popup khi click vào nền xám
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('popup-overlay')) {
    closePopup(e.target.id);
  }
});

/* ============================================================
   7. HỆ THỐNG ĐỒNG BỘ NGƯỜI DÙNG ONLINE THỜI GIAN THỰC (PUSHER)
   ============================================================ */
function loadRealtimeSystem() {
  // Bỏ qua hiển thị pill nếu là trang admin chuyên dụng hoặc nếu đã có pill
  if (!document.getElementById('umia-online-badge-pill')) {
    const pillHTML = `
      <div id="umia-online-badge-pill" style="
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: rgba(12, 13, 18, 0.85);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(0, 217, 126, 0.2);
        border-radius: 30px;
        padding: 6px 12px;
        display: flex;
        align-items: center;
        gap: 6px;
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.72rem;
        color: #fff;
        z-index: 9999;
        box-shadow: 0 4px 15px rgba(0, 217, 126, 0.08);
        pointer-events: none;
        transition: all 0.3s;
      ">
        <span style="
          width: 7px;
          height: 7px;
          background: #00d97e;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 8px #00d97e;
          animation: umiaLivePulse 1.8s infinite ease-in-out;
        "></span>
        <strong id="umia-online-badge-count" style="color: #00d97e; font-weight: 800;">1</strong>
      </div>
      <style>
        @keyframes umiaLivePulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.35); }
        }
      </style>
    `;
    document.body.insertAdjacentHTML('beforeend', pillHTML);
  }

  const cryptoJSUrl = 'https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js';
  const pusherUrl = 'https://js.pusher.com/8.0/pusher.min.js';
  
  function injectScript(src, onload) {
    const script = document.createElement('script');
    script.src = src;
    script.onload = onload;
    document.head.appendChild(script);
  }
  
  injectScript(cryptoJSUrl, () => {
    injectScript(pusherUrl, () => {
      initializePusherPresence();
    });
  });
}

function initializePusherPresence() {
  const PUSHER_KEY = 'cd5459f562a74a21fdb1';
  const PUSHER_SECRET = 'a4efbeaa5298533dde5d';
  const PUSHER_CLUSTER = 'ap1';
  
  // Custom Client-Side Authorizer for Pusher Presence (Static Hosting)
  const customAuthorizer = function(params, callback) {
    try {
      const socketId = params.socketId;
      const channelName = params.channelName;

      let userId = localStorage.getItem('umia_presence_user_id');
      if (!userId) {
        userId = 'user_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('umia_presence_user_id', userId);
      }
      
      let userInfo = { user_id: userId, user_info: { name: 'Khách vãng lai' } };
      const currentUser = JSON.parse(localStorage.getItem('umia_current_user'));
      if (currentUser) {
        userInfo.user_info.name = currentUser.fullname || currentUser.username;
        userInfo.user_info.role = currentUser.role || 'user';
      }
      
      const channelDataStr = JSON.stringify(userInfo);
      const stringToSign = socketId + ':' + channelName + ':' + channelDataStr;
      
      const hash = CryptoJS.HmacSHA256(stringToSign, PUSHER_SECRET).toString(CryptoJS.enc.Hex);
      const authSignature = PUSHER_KEY + ':' + hash;
      
      console.log('Pusher Client Auth success:', { socketId, channelName, userId });
      callback(null, {
        auth: authSignature,
        channel_data: channelDataStr
      });
    } catch (err) {
      console.error('Pusher Client Auth error:', err);
      callback(err, null);
    }
  };

  function updateAllOnlineUI(count) {
    // 1. Cập nhật Badge góc trái màn hình (cho khách hàng)
    const countEl = document.getElementById('umia-online-badge-count');
    if (countEl) {
      countEl.innerHTML = count;
    }
    
    // 2. Cập nhật Dashboard thống kê (cho admin - nếu đang mở)
    if (typeof window.triggerOnlineCountUpdate === 'function') {
      window.triggerOnlineCountUpdate(count);
    }
  }

  try {
    const pusher = new Pusher(PUSHER_KEY, {
      cluster: PUSHER_CLUSTER,
      forceTLS: true,
      channelAuthorization: {
        customHandler: customAuthorizer
      }
    });

    pusher.connection.bind('state_change', function(states) {
      console.log('Pusher Connection State:', states.current);
    });

    pusher.connection.bind('error', function(err) {
      console.error('Pusher Connection Error:', err);
    });

    const channel = pusher.subscribe('presence-umia-store');

    channel.bind('pusher:subscription_succeeded', (members) => {
      console.log('Pusher subscribed successfully. Members count:', members.count);
      window.onlineUsersCount = members.count;
      updateAllOnlineUI(members.count);
    });

    channel.bind('pusher:subscription_error', (status) => {
      console.error('Pusher Subscription Error status:', status);
    });

    channel.bind('pusher:member_added', (member) => {
      console.log('Pusher member added:', member);
      const count = channel.members.count;
      window.onlineUsersCount = count;
      updateAllOnlineUI(count);
    });

    channel.bind('pusher:member_removed', (member) => {
      console.log('Pusher member removed:', member);
      const count = channel.members.count;
      window.onlineUsersCount = count;
      updateAllOnlineUI(count);
    });
  } catch (err) {
    console.error('Pusher initialization failed:', err);
  }
}
