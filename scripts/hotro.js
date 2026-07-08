/* ============================================================
   Cửa hàng UmiaGame – hotro.js
   Logic tương tác cho Trang Hỗ trợ
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------
     1. DỮ LIỆU ĐƠN HÀNG MẪU (GIẢ LẬP CƠ SỞ DỮ LIỆU)
     ----------------------------------------------------------- */
  const mockOrders = [
    { id: 'DH-VUI123', email: 'nguyenanhtuan@example.com', status: 'processing', date: '14/06/2026', total: '250.000đ', game: 'Cyberpunk 2077' },
    { id: 'DH-KEY456', email: 'customer@gmail.com', status: 'delivered', date: '13/06/2026', total: '990.000đ', game: 'Black Myth: Wukong', key: 'WUKONG-8K9B-7YTR-2026' },
    { id: 'DH-OK789', email: 'gamer@outlook.com', status: 'completed', date: '12/06/2026', total: '450.000đ', game: 'Elden Ring', key: 'ELDEN-RING-SHADOW-ERTA-9999' }
  ];

  /* -----------------------------------------------------------
     HỆ THỐNG CHUYỂN ĐỔI TAB NỘI DUNG
     ----------------------------------------------------------- */
  const quickLinks = document.querySelectorAll('.support-menu-card');
  const supportPanels = document.querySelectorAll('.support-panel');

  function showPanel(panelId, cardElement) {
    // Ẩn tất cả các panel
    supportPanels.forEach(panel => {
      panel.classList.remove('active-panel');
    });

    // Hiển thị panel được chọn
    const targetPanel = document.getElementById(panelId);
    if (targetPanel) {
      targetPanel.classList.add('active-panel');
    }

    // Cập nhật trạng thái active của menu card
    quickLinks.forEach(link => {
      link.classList.remove('active');
    });

    // Tìm cardElement nếu không truyền trực tiếp
    if (cardElement) {
      cardElement.classList.add('active');
    } else {
      const matchCard = document.querySelector(`.support-menu-card[data-target="${panelId}"]`);
      if (matchCard) matchCard.classList.add('active');
    }
  }

  // Thiết lập hiển thị panel mặc định (FAQ)
  showPanel('faq-section-panel');

  /* -----------------------------------------------------------
     2. HỆ THỐNG HIỂN THỊ THÔNG BÁO NHANH (TOAST)
     ----------------------------------------------------------- */
  function showSupportToast(message, type = 'info') {
    // Kiểm tra nếu toast đã tồn tại
    let toast = document.getElementById('support-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'support-toast';
      toast.className = 'support-toast';
      document.body.appendChild(toast);
    }

    // Thiết lập kiểu dáng và biểu tượng dựa theo loại thông báo
    toast.className = `support-toast ${type} show`;
    let iconHTML = '';
    if (type === 'success') iconHTML = '<i class="fas fa-check-circle"></i>';
    else if (type === 'error') iconHTML = '<i class="fas fa-exclamation-circle"></i>';
    else iconHTML = '<i class="fas fa-info-circle"></i>';

    toast.innerHTML = `${iconHTML} <span>${message}</span>`;

    // Tự động ẩn sau 4 giây
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  /* -----------------------------------------------------------
     3. TÌM KIẾM CÂU HỎI FAQ VÀ HƯỚNG DẪN KÍCH HOẠT
     ----------------------------------------------------------- */
  const searchInput = document.getElementById('support-search');
  const searchBtn = document.getElementById('support-search-btn');

  function performSupportSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (query === '') {
      // Khôi phục hiển thị toàn bộ FAQ và Hướng dẫn
      document.querySelectorAll('.faq-item').forEach(item => item.style.display = 'block');
      document.querySelectorAll('.guide-tab-btn').forEach(btn => btn.style.display = 'flex');
      return;
    }

    let faqMatchCount = 0;
    let guideMatchCount = 0;

    // Tìm trong danh sách câu hỏi FAQ
    document.querySelectorAll('.faq-item').forEach(item => {
      const question = item.querySelector('.faq-question h5').innerText.toLowerCase();
      const answer = item.querySelector('.faq-answer-inner').innerText.toLowerCase();
      
      if (question.includes(query) || answer.includes(query)) {
        item.style.display = 'block';
        faqMatchCount++;
      } else {
        item.style.display = 'none';
      }
    });

    // Tìm trong danh sách Hướng dẫn kích hoạt
    const guideArticles = document.querySelectorAll('.guide-article');
    const guideBtns = document.querySelectorAll('.guide-tab-btn');
    
    guideBtns.forEach(btn => {
      const platform = btn.getAttribute('data-platform');
      const article = document.getElementById(`guide-${platform}`);
      const articleText = article ? article.innerText.toLowerCase() : '';
      
      if (platform.includes(query) || articleText.includes(query)) {
        btn.style.display = 'flex';
        guideMatchCount++;
      } else {
        btn.style.display = 'none';
      }
    });

    if (faqMatchCount === 0 && guideMatchCount === 0) {
      showSupportToast('Không tìm thấy kết quả phù hợp cho: "' + query + '"', 'info');
    } else {
      showSupportToast(`Tìm thấy ${faqMatchCount} câu hỏi và ${guideMatchCount} hướng dẫn phù hợp.`, 'success');
      // Hiển thị panel phù hợp
      if (faqMatchCount > 0) {
        showPanel('faq-section-panel');
      } else if (guideMatchCount > 0) {
        showPanel('guides-section-panel');
      }
      
      // Cuộn trang mượt đến vùng nội dung
      const mainCol = document.querySelector('.support-main-column');
      if (mainCol) {
        mainCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (searchInput.value === '') {
        performSupportSearch();
      }
    });
    
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        performSupportSearch();
      }
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', performSupportSearch);
  }

  /* -----------------------------------------------------------
     4. LOGIC HIỂN THỊ CÂU HỎI FAQ DẠNG XẾP LỚP (ACCORDION)
     ----------------------------------------------------------- */
  // Chuyển đổi danh mục câu hỏi FAQ
  const faqTabBtns = document.querySelectorAll('.faq-tab-btn');
  const faqGroupContents = document.querySelectorAll('.faq-group-content');

  faqTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetGroup = btn.getAttribute('data-group');
      
      // Cập nhật trạng thái active cho nút tab
      faqTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Cập nhật ẩn/hiện cho các nhóm câu hỏi
      faqGroupContents.forEach(content => {
        if (content.getAttribute('id') === `faq-${targetGroup}`) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });

  // SỰ KIỆN BOOTSTRAP: Lắng nghe sự kiện show.bs.collapse và hide.bs.collapse
  // để đồng bộ class '.open' (xoay icon mũi tên và viền card)
  document.querySelectorAll('.accordion-collapse').forEach(collapseEl => {
    const parentItem = collapseEl.closest('.faq-item');
    if (parentItem) {
      collapseEl.addEventListener('show.bs.collapse', () => {
        parentItem.classList.add('open');
      });
      collapseEl.addEventListener('hide.bs.collapse', () => {
        parentItem.classList.remove('open');
      });
    }
  });

  /* -----------------------------------------------------------
     5. CHUYỂN ĐỔI TAB HƯỚNG DẪN KÍCH HOẠT
     ----------------------------------------------------------- */
  const guideTabBtns = document.querySelectorAll('.guide-tab-btn');
  const guideArticles = document.querySelectorAll('.guide-article');

  guideTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPlatform = btn.getAttribute('data-platform');
      
      guideTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      guideArticles.forEach(article => {
        if (article.getAttribute('id') === `guide-${targetPlatform}`) {
          article.classList.add('active');
        } else {
          article.classList.remove('active');
        }
      });
    });
  });

  /* -----------------------------------------------------------
     6. KIỂM TRA TRẠNG THÁI ĐƠN HÀNG VỚI SƠ ĐỒ TIẾN TRÌNH
     ----------------------------------------------------------- */
  const orderCheckForm = document.getElementById('order-checker-form');
  const orderResult = document.getElementById('order-status-result');
  const progressLine = document.getElementById('order-progress-bar');
  const stepNodes = document.querySelectorAll('.order-stepper .step');

  if (orderCheckForm) {
    orderCheckForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const orderId = document.getElementById('check-order-id').value.trim().toUpperCase();
      const email = document.getElementById('check-order-email').value.trim().toLowerCase();

      if (orderId === '' || email === '') {
        showSupportToast('Vui lòng điền đầy đủ Mã đơn hàng và Email!', 'error');
        return;
      }

      // Kiểm tra cơ sở dữ liệu
      let match = mockOrders.find(o => o.id === orderId && o.email === email);

      // Giả lập tương tác: Nếu là mã mới có định dạng DH-XXXXX, tự tạo ngẫu nhiên một đơn hàng giả lập để hiển thị tiến trình đang hoạt động
      if (!match && orderId.startsWith('DH-')) {
        const statuses = ['processing', 'delivered', 'completed'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        const keyCodes = ['STEAM-KEY-VAL-777-XYZ', 'EPIC-KEY-GAME-999-ABC', 'EA-APP-PLAY-123-POW'];
        const randomKey = keyCodes[Math.floor(Math.random() * keyCodes.length)];
        match = {
          id: orderId,
          email: email,
          status: randomStatus,
          date: 'Hôm nay',
          total: 'Tùy chọn',
          game: 'Tựa game mua gần nhất',
          key: randomKey
        };
        // Lưu tạm thời để có thể tìm kiếm ở các lần sau
        mockOrders.push(match);
      }

      if (match) {
        renderOrderResult(match);
      } else {
        orderResult.style.display = 'none';
        showSupportToast('Không tìm thấy đơn hàng hoặc Email không chính xác. Mã đơn mẫu: DH-KEY456, Email: customer@gmail.com', 'error');
      }
    });
  }

  function renderOrderResult(order) {
    orderResult.style.display = 'block';
    
    // Điền thông tin chi tiết vào giao diện
    document.getElementById('res-order-id').textContent = order.id;
    document.getElementById('res-game').textContent = order.game;
    document.getElementById('res-date').textContent = order.date;

    const keyBox = document.getElementById('order-key-box');
    const keyCodeEl = document.getElementById('order-key-code');

    // Đặt lại các class tiến trình
    stepNodes.forEach(step => step.className = 'step');

    // Xử lý hiển thị tiến trình và hiệu ứng
    let progressPercentage = 0;
    if (order.status === 'processing') {
      stepNodes[0].classList.add('active');
      progressPercentage = 0;
      keyBox.style.display = 'none';
    } 
    else if (order.status === 'delivered') {
      stepNodes[0].classList.add('completed');
      stepNodes[1].classList.add('active');
      progressPercentage = 50;

      // Hiển thị hộp chứa mã Key
      keyBox.style.display = 'block';
      keyCodeEl.textContent = order.key || 'Mã đang tạo...';
    } 
    else if (order.status === 'completed') {
      stepNodes[0].classList.add('completed');
      stepNodes[1].classList.add('completed');
      stepNodes[2].classList.add('completed');
      progressPercentage = 100;

      // Hiển thị hộp chứa mã Key
      keyBox.style.display = 'block';
      keyCodeEl.textContent = order.key || 'Mã đã kích hoạt';
    }

    // Chạy hiệu ứng đường tiến trình
    setTimeout(() => {
      progressLine.style.width = progressPercentage + '%';
    }, 100);

    // Cuộn mượt tới phần hiển thị kết quả
    orderResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    showSupportToast('Tìm thấy thông tin đơn hàng ' + order.id, 'success');
  }

  // Sao chép mã Key vào bộ nhớ tạm
  const copyKeyBtn = document.getElementById('copy-key-btn');
  if (copyKeyBtn) {
    copyKeyBtn.addEventListener('click', () => {
      const keyCode = document.getElementById('order-key-code').textContent;
      navigator.clipboard.writeText(keyCode).then(() => {
        showSupportToast('Đã sao chép mã Key game thành công!', 'success');
      }).catch(err => {
        showSupportToast('Lỗi khi sao chép key!', 'error');
      });
    });
  }

  /* -----------------------------------------------------------
     7. XỬ LÝ FORM GỬI HỖ TRỢ VÀ BÁO LỖI KEY GAME
     ----------------------------------------------------------- */
  const formTabBtns = document.querySelectorAll('.form-tab-btn');
  const supportFormContents = document.querySelectorAll('.support-form-content');

  function switchFormTab(targetType) {
    formTabBtns.forEach(b => {
      if (b.getAttribute('data-type') === targetType) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    supportFormContents.forEach(content => {
      if (content.getAttribute('id') === `form-${targetType}`) {
        content.classList.add('active');
      } else {
        content.classList.remove('active');
      }
    });
  }

  formTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetType = btn.getAttribute('data-type');
      switchFormTab(targetType);
    });
  });

  // KHU VỰC KÉO THẢ TẢI FILE ĐÍNH KÈM
  const dropzones = document.querySelectorAll('.file-dropzone');
  const uploadedFilesMap = new Map(); // Lưu trữ danh sách tệp tin theo id của vùng kéo thả

  dropzones.forEach(zone => {
    const input = zone.querySelector('input[type="file"]');
    const previewContainer = zone.parentElement.querySelector('.file-list-preview');
    const zoneId = zone.id;
    uploadedFilesMap.set(zoneId, []);

    // Mở hộp thoại chọn tệp tin khi click vào vùng kéo thả
    zone.addEventListener('click', () => {
      input.click();
    });

    // Các sự kiện kéo và thả tệp tin
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('dragover');
    });

    zone.addEventListener('dragleave', () => {
      zone.classList.remove('dragover');
    });

    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('dragover');
      const files = e.dataTransfer.files;
      handleFilesAdded(files, zoneId, previewContainer);
    });

    input.addEventListener('change', () => {
      const files = input.files;
      handleFilesAdded(files, zoneId, previewContainer);
    });
  });

  function handleFilesAdded(files, zoneId, previewContainer) {
    const fileList = uploadedFilesMap.get(zoneId);
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      // Chỉ chấp nhận tải lên tệp ảnh
      if (!file.type.startsWith('image/')) {
        showSupportToast('Chỉ chấp nhận ảnh chụp màn hình (PNG, JPG, JPEG)!', 'error');
        continue;
      }
      
      // Tránh tải tệp trùng lặp
      if (fileList.some(f => f.name === file.name && f.size === file.size)) {
        continue;
      }

      fileList.push(file);
    }

    renderFilePreviews(zoneId, previewContainer);
  }

  function renderFilePreviews(zoneId, previewContainer) {
    if (!previewContainer) return;
    
    const fileList = uploadedFilesMap.get(zoneId);
    previewContainer.innerHTML = '';

    fileList.forEach((file, index) => {
      const chip = document.createElement('div');
      chip.className = 'preview-chip';
      chip.innerHTML = `
        <i class="far fa-image"></i>
        <span>${file.name.length > 20 ? file.name.substring(0, 17) + '...' : file.name}</span>
        <button type="button" data-index="${index}"><i class="fas fa-times"></i></button>
      `;

      // Logic xử lý nút xóa tệp đã chọn
      chip.querySelector('button').addEventListener('click', (e) => {
        e.stopPropagation(); // Tránh kích hoạt lại sự kiện click của vùng kéo thả
        fileList.splice(index, 1);
        renderFilePreviews(zoneId, previewContainer);
      });

      previewContainer.appendChild(chip);
    });
  }

  // XỬ LÝ GỬI FORM TICKET HỖ TRỢ
  const ticketForm = document.getElementById('ticket-inner-form');
  if (ticketForm) {
    ticketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('ticket-name').value.trim();
      const email = document.getElementById('ticket-email').value.trim();
      const orderId = document.getElementById('ticket-order-id').value.trim();
      const issue = document.getElementById('ticket-issue').value;
      const desc = document.getElementById('ticket-desc').value.trim();
      const files = uploadedFilesMap.get('ticket-dropzone') || [];

      if (!name || !email || !desc) {
        showSupportToast('Vui lòng điền đủ Họ tên, Email và Mô tả lỗi!', 'error');
        return;
      }

      // Giả lập gửi ticket thành công
      const randomTicketNum = Math.floor(100000 + Math.random() * 900000);
      const ticketId = `UMIA-${randomTicketNum}`;

      // Lưu yêu cầu hỗ trợ vào LocalStorage để đồng bộ với dashboard admin
      const supportReqs = JSON.parse(localStorage.getItem('umia_support_requests')) || [];
      supportReqs.unshift({
        sender: name,
        email: email,
        title: `Hỗ trợ: ${issue} (${ticketId})`,
        desc: desc + (orderId ? ` (Mã đơn hàng: ${orderId})` : ''),
        date: new Date().toLocaleString('vi-VN'),
        status: 'Mới'
      });
      localStorage.setItem('umia_support_requests', JSON.stringify(supportReqs));

      showSupportToast(`Đã gửi yêu cầu hỗ trợ thành công! Mã Ticket: ${ticketId}`, 'success');

      // Đặt lại toàn bộ form
      ticketForm.reset();
      uploadedFilesMap.set('ticket-dropzone', []);
      const preview = ticketForm.querySelector('.file-list-preview');
      if (preview) preview.innerHTML = '';

      // Ghi log ticket giả lập ra console
      console.log('--- Ticket Submitted ---');
      console.log('Ticket ID:', ticketId);
      console.log('Customer:', name, `(${email})`);
      console.log('Order:', orderId || 'None');
      console.log('Issue Type:', issue);
      console.log('Description:', desc);
      console.log('Attached Files:', files.map(f => f.name));
    });
  }

  // XỬ LÝ GỬI FORM BÁO LỖI KEY GAME
  const keyErrorForm = document.getElementById('key-error-inner-form');
  if (keyErrorForm) {
    keyErrorForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const gameName = document.getElementById('err-game-name').value.trim();
      const errKey = document.getElementById('err-key-code').value.trim();
      const errDesc = document.getElementById('err-desc').value.trim();
      const files = uploadedFilesMap.get('key-error-dropzone') || [];

      if (!gameName || !errKey) {
        showSupportToast('Vui lòng điền tên game và mã key game bị lỗi!', 'error');
        return;
      }

      if (files.length === 0) {
        showSupportToast('Vui lòng tải lên ảnh chụp màn hình thông báo lỗi kích hoạt!', 'error');
        return;
      }

      // Lấy thông tin người dùng hiện tại nếu có
      let senderName = 'Khách hàng';
      let senderEmail = 'N/A';
      if (typeof authManager !== 'undefined') {
        const user = authManager.getCurrentUser();
        if (user) {
          senderName = user.fullname || user.username;
          senderEmail = user.email || 'N/A';
        }
      }

      // Lưu báo cáo lỗi key vào LocalStorage để đồng bộ với dashboard admin
      const supportReqs = JSON.parse(localStorage.getItem('umia_support_requests')) || [];
      supportReqs.unshift({
        sender: senderName,
        email: senderEmail,
        title: `Báo lỗi Key: ${gameName}`,
        desc: `Mã key lỗi: ${errKey}. Chi tiết: ${errDesc || 'Không có mô tả chi tiết'}`,
        date: new Date().toLocaleString('vi-VN'),
        status: 'Mới'
      });
      localStorage.setItem('umia_support_requests', JSON.stringify(supportReqs));

      showSupportToast(`Báo cáo lỗi key game ${gameName} đã gửi! Kỹ thuật viên sẽ kiểm tra trong 15 phút.`, 'success');

      // Đặt lại toàn bộ form
      keyErrorForm.reset();
      uploadedFilesMap.set('key-error-dropzone', []);
      const preview = keyErrorForm.querySelector('.file-list-preview');
      if (preview) preview.innerHTML = '';

      console.log('--- Key Error Submitted ---');
      console.log('Game Name:', gameName);
      console.log('Key Code:', errKey);
      console.log('Description:', errDesc || 'No details provided');
      console.log('Attached Screen Proofs:', files.map(f => f.name));
    });
  }



  /* -----------------------------------------------------------
     9. CLICK CARD LIÊN KẾT NHANH ĐỂ CHUYỂN ĐỔI PANEL
     ----------------------------------------------------------- */
  quickLinks.forEach(card => {
    card.addEventListener('click', () => {
      const targetId = card.getAttribute('data-target');
      const action = card.getAttribute('data-action');

      if (targetId) {
        showPanel(targetId, card);
        // Cuộn trang mượt đến panel hiển thị, đặc biệt trên thiết bị di động
        const mainCol = document.querySelector('.support-main-column');
        if (mainCol) {
          mainCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      if (action) {
        if (action === 'ticket') {
          switchFormTab('ticket');
        } else if (action === 'key-error') {
          switchFormTab('key-error');
        }
      }
    });
  });

});
