/* ============================================================
   Cửa hàng UmiaGame – script.js
   Mã nguồn ES6 | Đầy đủ chức năng | Hiệu ứng | Tương tác
   ============================================================ */

'use strict';

/* ────────────────────────────────────────────
   DỮ LIỆU – Trò chơi, Khuyến mãi, Tin tức, Thư viện ảnh
───────────────────────────────────────────── */

// Tự động dọn dẹp LocalStorage cũ nếu phát hiện dữ liệu bị lỗi mã hóa (mojibake) từ trước
const checkNews = localStorage.getItem('umia_news_data');
const checkGames = localStorage.getItem('umia_games_data');
if ((checkNews && (checkNews.includes('tá»') || checkNews.includes('Ä‘') || checkNews.includes('cÃ¹ng'))) ||
    (checkGames && (checkGames.includes('tá»') || checkGames.includes('Ä‘') || checkGames.includes('cÃ¹ng')))) {
  localStorage.removeItem('umia_news_data');
  localStorage.removeItem('umia_games_data');
}

let gamesData = JSON.parse(localStorage.getItem('umia_games_data'));
// Tự động cập nhật nếu danh sách game trong localStorage còn chứa game đã xóa (id: 6) hoặc độ dài không bằng 10
if (gamesData && (gamesData.length !== 10 || gamesData.some(g => g.id === 6))) {
  localStorage.removeItem('umia_games_data');
  gamesData = null;
}

if (!gamesData) {
  gamesData = [
    { id:1,  name:'Cyberpunk 2077',         genre:'RPG / Open World',   price:799000, sale:239700, disc:70, img:'images/Cyberpunk 2077.jpg', badge:'HOT', new:false },
    { id:2,  name:'Elden Ring',             genre:'Action RPG',         price:999000, sale:499500, disc:50, img:'images/Elden Ring.jpg', badge:'HOT', new:false },
    { id:3,  name:'Red Dead Redemption 2',  genre:'Adventure / Open World', price:699000, sale:279600, disc:60, img:'images/Red Dead Redemption.jpg', badge:'SALE', new:false },
    { id:4,  name:'God of War: Ragnarök',   genre:'Action / Adventure', price:899000, sale:674250, disc:25, img:'images/God of War.jpg', badge:'NEW', new:true },
    { id:5,  name:'Hogwarts Legacy',        genre:'RPG / Action',       price:799000, sale:559300, disc:30, img:'images/Hogwarts Legacy.jpg', badge:'HOT', new:false },
    { id:7,  name:'Starfield',              genre:'RPG / Space',        price:849000, sale:594300, disc:30, img:'images/Starfield.jpg', badge:'NEW', new:true },
    { id:8,  name:'Baldur\'s Gate 3',       genre:'RPG / Turn-Based',   price:899000, sale:449500, disc:50, img:'images/Baldurs Gate 3.jpg', badge:'HOT', new:false },
    { id:9,  name:'Alan Wake 2',            genre:'Survival Horror',    price:749000, sale:449400, disc:40, img:'images/Alan Wake 2.jpg', badge:'NEW', new:true },
    { id:10, name:'Assassin\'s Creed Mirage', genre:'Action / Stealth', price:699000, sale:349500, disc:50, img:'images/Assassins Creed Mirage.jpg', badge:'SALE', new:false },
    { id:111, name:'The Witcher 3',         genre:'RPG / Adventure',   price:499000, sale:99800,  disc:80, img:'images/The Witcher 3.jpg', badge:'SALE', new:false }
  ];
  localStorage.setItem('umia_games_data', JSON.stringify(gamesData));
}
window.gamesData = gamesData;


let newsData = JSON.parse(localStorage.getItem('umia_news_data'));
if (!newsData || !newsData[0] || !newsData[0].content) {
  newsData = [
    {
      id: 6,
      tag:'Tin nổi bật',
      title:'Cyberpunk 2077: Phantom Liberty – DLC Đỉnh Cao Năm 2024',
      excerpt:'CD Projekt Red ra mắt bản DLC Phantom Liberty với nội dung khổng lồ, đồ họa cải tiến vượt bậc và câu chuyện hấp dẫn đưa người chơi vào Night City.',
      content: `<p>Phantom Liberty là bản mở rộng cốt truyện mang phong cách gián điệp viễn tưởng vô cùng kịch tính dành cho Cyberpunk 2077. Bạn sẽ tiếp tục vào vai V, bước chân vào Dogtown - một khu vực ngoài vòng pháp luật đầy nguy hiểm để giải cứu Tổng thống Hữu bang Mới.</p>
      <p>Sự góp mặt của tài tử Idris Elba trong vai đặc vụ Solomon Reed cùng cốt truyện đen tối, nhiều nút thắt bất ngờ đã biến Phantom Liberty thành một trong những DLC hay nhất mọi thời đại. Đi kèm với bản cập nhật 2.0 thay đổi hoàn toàn hệ thống kỹ năng và chiến đấu bằng xe cộ, Cyberpunk 2077 giờ đây đã hoàn thiện và đáng chơi hơn bao giờ hết.</p>`,
      date:'15/12/2024', author:'Admin', views:'12.5K',
      img:'images/Cyberpunk 2077.jpg'
    },
    {
      id: 3,
      tag:'Review',
      title:'Elden Ring: Shadow of the Erdtree – Masterpiece hay Overrated?',
      excerpt:'Chúng tôi đã dành 80 giờ để khám phá toàn bộ nội dung của DLC mới nhất từ FromSoftware. Đây là đánh giá trung thực nhất!',
      content: `<p>Shadow of the Erdtree là chương DLC lớn nhất và duy nhất của Elden Ring, đưa người chơi đến với Land of Shadow - vùng đất bị che giấu khỏi cây thế giới Erdtree. Dưới sự dẫn dắt của á thần Miquella, người chơi sẽ khám phá những bí mật đen tối nhất của Nữ hoàng Marika.</p>
      <p>Về gameplay, bản mở rộng mang đến độ khó vượt trội thách thức ngay cả những game thủ kỳ cựu. Bản đồ được thiết kế đa tầng tinh xảo cùng hàng loạt boss mới siêu mạnh như Messmer the Impaler hay Consort Radahn. Dù nhận nhiều ý kiến trái chiều về độ khó có phần "quá đà", đây vẫn là một tuyệt tác nghệ thuật không thể bỏ qua đối với fan của dòng game Souls-like.</p>`,
      date:'10/12/2024', author:'GameReview', views:'8.9K',
      img:'images/Elden Ring.jpg'
    },
    {
      id: 4,
      tag:'Khuyến mãi',
      title:'Steam Winter Sale 2024: Danh Sách Game Đáng Mua Nhất',
      excerpt:'Mùa sale mùa đông Steam đã bắt đầu với hàng nghìn game giảm giá sốc. Chúng tôi tổng hợp những tựa game xứng đáng nhất để chi tiền.',
      content: `<p>Đến hẹn lại lên, Steam Winter Sale 2024 đã chính thức đổ bộ mang theo hàng vạn deal giảm giá sâu chưa từng có. Đây là cơ hội vàng để các game thủ lấp đầy thư viện game của mình trước thềm năm mới.</p>
      <p>Các siêu phẩm như Cyberpunk 2077, Red Dead Redemption 2, hay Elden Ring đều ghi nhận mức giảm giá kỷ lục từ 50% đến 70%. Bên cạnh đó, các tựa game indie chất lượng như Hades, Hollow Knight, hay Celeste cũng có mức giá cực kỳ rẻ chỉ từ vài chục nghìn đồng. Hãy nhanh tay nạp ví Steam để không bỏ lỡ đợt ưu đãi lớn nhất năm này nhé!</p>`,
      date:'05/12/2024', author:'UmiaGame', views:'22.1K',
      img:'images/Steam Winter Sale 2024.jpg'
    },
    {
      id: 1,
      tag:'Update',
      title:'GTA VI Chính Thức Xác Nhận Ra Mắt: Mọi Thứ Bạn Cần Biết',
      excerpt:'Rockstar Games cuối cùng đã xác nhận ngày ra mắt GTA VI cùng nhiều thông tin thú vị về thế giới mở, nhân vật và gameplay mới.',
      content: `<p>Sau nhiều năm mong mỏi, Rockstar Games đã chính thức xác nhận ngày phát hành cho Grand Theft Auto VI (GTA VI) vào mùa thu năm 2025. Đoạn trailer đầu tiên đã làm nổ tung các mạng xã hội với hình ảnh hoành tráng của thành phố Vice City phiên bản hiện đại, rực rỡ ánh đèn neon và vô cùng sống động.</p>
      <p>Điểm nhấn lớn nhất là sự xuất hiện của hai nhân vật chính Lucia và Jason, lấy cảm hứng từ cặp đôi tội phạm khét tiếng Bonnie và Clyde. Người chơi sẽ được trải nghiệm cốt truyện đầy kịch tính, các pha rượt đuổi nghẹt thở và một thế giới mở rộng lớn chưa từng có, hứa hẹn đặt ra chuẩn mực mới cho ngành công nghiệp game thế giới.</p>
      <blockquote>"GTA VI không chỉ là một tựa game, nó là một sự kiện văn hóa đại chúng." - Trích dẫn từ giới chuyên môn.</blockquote>
      <p>Hãy cùng chuẩn bị dung lượng ổ cứng vì tựa game này được dự đoán sẽ ngốn ít nhất 150GB SSD và yêu cầu cấu hình không hề dễ thở!</p>`,
      date:'01/12/2024', author:'GameNews', views:'45.3K',
      img:'images/GTA VI.jpg'
    },
    {
      id: 5,
      tag:'Tips',
      title:'10 Game PC Hay Nhất Năm 2024 Mà Bạn Không Thể Bỏ Lỡ',
      excerpt:'Năm 2025 là một năm bùng nổ của làng game. Chúng tôi tổng hợp 10 tựa game hay nhất mà mọi game thủ đều phải trải nghiệm.',
      content: `<p>Năm 2024 là một năm bùng nổ của thị trường game PC với hàng loạt bom tấn chất lượng ra mắt. Từ game thế giới mở hành động đến những tác phẩm độc lập tinh tế, dưới đây là danh sách 10 tựa game xuất sắc nhất năm:</p>
      <ul>
        <li><strong>Black Myth: Wukong</strong> - Kiệt tác hành động RPG thế giới.</li>
        <li><strong>Elden Ring: Shadow of the Erdtree</strong> - Bản mở rộng đỉnh cao.</li>
        <li><strong>Helldivers 2</strong> - Game bắn súng co-op vui nhộn và kịch tính nhất năm.</li>
        <li><strong>Balatro</strong> - Tựa game thẻ bài xây dựng bộ bài poker gây nghiện.</li>
        <li><strong>Alan Wake 2</strong> - Tuyệt phẩm kinh dị tâm lý đỉnh cao.</li>
      </ul>
      <p>Dù gu game của bạn là gì, danh sách này chắc chắn sẽ có ít nhất một tựa game khiến bạn mê mẩn hàng chục giờ liền.</p>`,
      date:'28/11/2024', author:'UmiaGame', views:'18.7K',
      img:'images/10 Game PC Hay Nhất Năm 2024.jpg'
    },
    {
      id: 2,
      tag:'Game Review',
      title:'Black Myth: Wukong - Siêu Phẩm Hành Động Xứng Tầm Kỳ Quan Công Nghệ',
      excerpt:'Hành trình Tây Du ký lạ chưa từng có với nền đồ họa Unreal Engine 5 đỉnh cao đã hoàn toàn chinh phục cộng đồng game thủ toàn cầu.',
      content: `<p>Black Myth: Wukong đã thực sự tạo nên một cơn địa chấn toàn cầu ngay khi ra mắt. Tựa game nhập vai hành động đến từ nhà phát triển Game Science không chỉ tôn vinh tác phẩm văn học kinh điển Tây Du Ký mà còn nâng tầm nó bằng đồ họa Unreal Engine 5 đỉnh cao.</p>
      <p>Với lối chơi hành động tốc độ cao kết hợp giữa phong cách Souls-like và phiêu lưu truyền thống, bạn sẽ vào vai Thiên Mệnh Nhân (The Destined One) lên đường tìm lại các lục căn của Tề Thiên Đại Thánh. Các trận chiến đấu boss được thiết kế vô cùng mãn nhãn, nghệ thuật tạo hình quái vật độc đáo mang đậm bản sắc văn hóa phương Đông.</p>
      <p>Tựa game nhận được điểm số gần như tuyệt đối từ các chuyên trang đánh giá uy tín và đạt doanh thu kỷ lục chỉ sau vài ngày ra mắt, xứng đáng là một trong những ứng cử viên nặng ký nhất cho danh hiệu Game of the Year.</p>`,
      date:'20/11/2024', author:'GameInside', views:'52.4K',
      img:'images/Monkey King GIF by NVIDIA GeForce.gif'
    }
  ];
  localStorage.setItem('umia_news_data', JSON.stringify(newsData));
}
window.newsData = newsData;



/* ────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
const fmt = n => n.toLocaleString('vi-VN') + '₫';

/* ────────────────────────────────────────────
 /* --------------------------------------------
   1. LOADING SCREEN
--------------------------------------------- */
(function initLoader() {
  const bar  = document.getElementById('loader-bar');
  const screen = document.getElementById('loading-screen');
  
  // Thêm dòng này: Nếu không có loading screen (như ở trang đăng ký) thì dừng lại, không chạy lỗi
  if (!bar || !screen) return; 

  let pct = 0;
  const iv = setInterval(() => {
    pct += Math.random() * 18;
    if (pct >= 100) { pct = 100; clearInterval(iv); }
    bar.style.width = pct + '%';
    if (pct === 100) {
      setTimeout(() => screen.classList.add('hidden'), 400);
    }
  }, 120);
})();

/* ────────────────────────────────────────────
   2. PARALLAX STARS
───────────────────────────────────────────── */
(function createStars() {
  const container = document.getElementById('parallax-stars');
  if (!container) return;
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%; top:${Math.random()*100}%;
      animation-delay:${Math.random()*4}s;
      animation-duration:${2+Math.random()*4}s;
    `;
    container.appendChild(s);
  }
  // Hiệu ứng Parallax theo vị trí di chuột
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    container.style.transform = `translate(${x}px, ${y}px)`;
  });
})();

/* ────────────────────────────────────────────
   3. HERO SLIDESHOW
───────────────────────────────────────────── */
(function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsWrap = document.getElementById('hero-dots');
  const prevBtn  = document.getElementById('hero-prev');
  const nextBtn  = document.getElementById('hero-next');
  
  // ĐỂ THÊM DÒNG NÀY VÀO: Nếu không có các phần tử này thì thoát hàm, không báo lỗi
  if (!dotsWrap || !prevBtn || !nextBtn || slides.length === 0) return;

  let current = 0, timer;

  // Tạo các dấu chấm điều hướng cho banner slider
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'hero-dot' + (i===0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(d);
  });

  function goTo(idx) {
    slides[current].classList.remove('active');
    dotsWrap.children[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.children[current].classList.add('active');
    restartTimer();
  }

  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  restartTimer();
})();

/* ────────────────────────────────────────────
   4. TYPING TEXT ANIMATION
───────────────────────────────────────────── */
(function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;
  const phrases = [
    'Thế Giới Game Bản Quyền',
    'Hàng Nghìn Tựa Game Chính Hãng',
    'Trải Nghiệm Gaming Đỉnh Cao',
    'Key Game – Nhận Ngay – Chơi Liền',
  ];
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const phrase = phrases[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      el.className = 'typing-text typing-cursor';
      if (ci === phrase.length) { deleting = true; setTimeout(type, 2200); return; }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 40 : 85);
  }
  type();
})();

/* ────────────────────────────────────────────
   5. COUNTER ANIMATION
───────────────────────────────────────────── */
function animateCounters(elements) {
  elements.forEach(el => {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const steps = 60;
    const step = Math.max(1, target / steps);
    const iv = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(iv);
      }
      el.textContent = Math.floor(current).toLocaleString('vi-VN') + suffix;
    }, 25);
  });
}
// Kích hoạt khi cuộn trang vào tầm nhìn sử dụng IntersectionObserver
const statsObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const container = entry.target;
      const elements = container.querySelectorAll('[data-target]');
      animateCounters(elements);
      observer.unobserve(container); // Chỉ chạy hiệu ứng hoạt họa một lần duy nhất
    }
  });
}, { threshold: 0.15 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ────────────────────────────────────────────
/* --------------------------------------------
   6. SCROLL PROGRESS
--------------------------------------------- */
const scrollBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  if (!scrollBar) return; // Chắc chắn: Không có thanh scroll thì bỏ qua
  const scrolled = document.documentElement.scrollTop;
  const total    = document.documentElement.scrollHeight - window.innerHeight;
  scrollBar.style.width = (scrolled / total * 100) + '%';
}, { passive: true });

/* --------------------------------------------
   7. STICKY HEADER + BACK TO TOP + NAV ACTIVE
--------------------------------------------- */
const header  = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  
  // Chắc chắn an toàn: Tồn tại thì mới toggle class
  if (header) header.classList.toggle('scrolled', y > 60);

  // Đánh dấu liên kết menu đang hoạt động
  navLinks.forEach(link => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    const top = target.offsetTop - 140;
    const bot = top + target.offsetHeight;
    link.classList.toggle('active', y >= top && y < bot);
  });
}, { passive: true });
/* ────────────────────────────────────────────
 /* --------------------------------------------
   8. HAMBURGER / MOBILE MENU
--------------------------------------------- */
const hamburger = document.getElementById('hamburger');
const navbar    = document.getElementById('navbar');

// Thêm if (hamburger && navbar) để nếu không có menu (ở trang đăng ký) thì tự bỏ qua
if (hamburger && navbar) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navbar.classList.toggle('open');
  });
  
  // Đóng menu khi click vào liên kết điều hướng
  navbar.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navbar.classList.remove('open');
    });
  });
}



/* ────────────────────────────────────────────
   10. RIPPLE EFFECT
───────────────────────────────────────────── */
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const wave = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    wave.className = 'ripple-wave';
    wave.style.cssText = `
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top  - size/2}px;
    `;
    this.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  });
});

/* ────────────────────────────────────────────
   11. RENDER HOT GAMES
───────────────────────────────────────────── */
function renderGames() {
  const grid = document.getElementById('hot-games-grid');
  if (!grid) return;
  grid.innerHTML = gamesData.map(g => `
    <div class="game-card reveal-item">
      <div class="game-img-wrap">
        <img src="${g.img}" alt="${g.name}" loading="lazy" />
        <span class="game-badge ${g.new ? 'new-badge':''}">${g.badge}</span>
      </div>
      <div class="game-info">
        <div class="game-genre">${g.genre}</div>
        <div class="game-name">${g.name}</div>
        <div class="game-price">
          ${g.disc > 0 ? `<span class="price-original">${fmt(g.price)}</span>` : ''}
          <span class="price-sale">${g.disc > 0 ? fmt(g.sale) : 'Miễn phí'}</span>
          ${g.disc > 0 ? `<span class="discount-badge">-${g.disc}%</span>` : ''}
        </div>
        <div class="game-actions">
          <button class="btn-sm btn-detail" onclick="openGameDetail(${g.id})"><i class="fas fa-info-circle"></i> Chi tiết</button>
          <button class="btn-sm btn-buy ripple" onclick="addToCartGlobal('${g.id}', '${g.name.replace(/'/g, "\\'")}', ${g.disc > 0 ? g.sale : g.price}, '${g.img}')"><i class="fas fa-cart-plus"></i> Mua</button>
        </div>
      </div>
    </div>
  `).join('');
  observeReveal();
}





/* ────────────────────────────────────────────
   12. SALE SLIDER
───────────────────────────────────────────── */
(function initSaleSlider() {
  const slider   = document.getElementById('sale-slider');
  const prevBtn  = document.getElementById('sale-prev');
  const nextBtn  = document.getElementById('sale-next');
  if (!slider) return;

  slider.innerHTML = salesData.map(s => `
    <div class="sale-card">
      <div class="sale-card-img">
        <img src="${s.img}" alt="${s.name}" loading="lazy" />
        <span class="sale-pct">-${s.disc}%</span>
      </div>
      <div class="sale-card-info">
        <h4>${s.name}</h4>
        <div class="sale-price">
          <span class="old">${fmt(s.oldP)}</span>
          <span class="new">${fmt(s.newP)}</span>
        </div>
        <button class="btn-sm btn-buy ripple" style="width:100%;margin-top:10px" onclick="addToCartGlobal('${s.name}', '${s.name.replace(/'/g, "\\'")}', ${s.newP}, '${s.img}')"><i class="fas fa-bolt"></i> Mua ngay</button>
      </div>
    </div>
  `).join('');

  let offset = 0;
  const cardW = 240; // Chiều rộng ước lượng của card game + khoảng cách giữa các card
  const maxOffset = -(salesData.length - 3) * cardW;

  prevBtn.addEventListener('click', () => {
    offset = Math.min(offset + cardW, 0);
    slider.style.transform = `translateX(${offset}px)`;
  });
  nextBtn.addEventListener('click', () => {
    offset = Math.max(offset - cardW, maxOffset);
    slider.style.transform = `translateX(${offset}px)`;
  });
})();

/* ────────────────────────────────────────────
   13. COUNTDOWN TIMER
───────────────────────────────────────────── */
(function initCountdown() {
  const hEl = document.getElementById('cd-h');
  const mEl = document.getElementById('cd-m');
  const sEl = document.getElementById('cd-s');
  if (!hEl) return;

  // End time: 23 hours from now
  const endTime = new Date().getTime() + (23 * 3600 + 45 * 60 + 30) * 1000;

  function update() {
    const diff = endTime - new Date().getTime();
    if (diff <= 0) { hEl.textContent = mEl.textContent = sEl.textContent = '00'; return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    hEl.textContent = String(h).padStart(2,'0');
    mEl.textContent = String(m).padStart(2,'0');
    sEl.textContent = String(s).padStart(2,'0');
  }
  update();
  setInterval(update, 1000);
})();

/* ────────────────────────────────────────────
   14. RENDER NEWS
───────────────────────────────────────────── */
function renderNews() {
  const grid = document.getElementById('news-grid');
  if (!grid) return;
  grid.innerHTML = newsData.map(n => `
    <div class="news-card reveal-item">
      <div class="news-img" onclick="openNewsDetail(${n.id})" style="cursor: pointer;">
        <img src="${n.img}" alt="${n.title}" loading="lazy" />
        <span class="news-tag">${n.tag}</span>
      </div>
      <div class="news-body">
        <div class="news-meta">
          <span><i class="fas fa-calendar"></i>${n.date}</span>
          <span><i class="fas fa-user"></i>${n.author}</span>
          <span><i class="fas fa-eye"></i>${n.views}</span>
        </div>
        <h3 onclick="openNewsDetail(${n.id})" style="cursor: pointer;">${n.title}</h3>
        <p>${n.excerpt}</p>
        <a href="#" class="btn-read" onclick="event.preventDefault(); openNewsDetail(${n.id});"><i class="fas fa-arrow-right"></i> Đọc thêm</a>
      </div>
    </div>
  `).join('');
  observeReveal();
}

/* ============================================================
   NEWS DETAIL POPUP FOR INDEX PAGE
   ============================================================ */

function openNewsDetail(newsId) {
  const article = newsData.find(n => n.id === newsId);
  if (!article) return;

  if (!document.getElementById('ndp-overlay')) {
    injectNewsPopupDOM();
  }

  const overlay = document.getElementById('ndp-overlay');
  const popup = document.getElementById('ndp-popup');

  // Related articles (articles from the newsData list, excluding current)
  const related = newsData
    .filter(n => n.id !== article.id)
    .slice(0, 3);

  const relatedHTML = related.length > 0 ? `
    <div class="ndp-related-section">
      <h3><i class="fas fa-link"></i> Tin tức khác</h3>
      <div class="ndp-related-grid">
        ${related.map(r => `
          <div class="ndp-related-card" onclick="openNewsDetail(${r.id})">
            <div class="ndp-related-img-wrap">
              <img src="${r.img}" alt="${r.title}">
            </div>
            <div class="ndp-related-info">
              <h4>${r.title}</h4>
              <span><i class="fas fa-calendar-alt"></i> ${r.date}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  popup.innerHTML = `
    <button class="ndp-close" onclick="closeNewsDetail()" aria-label="Đóng"><i class="fas fa-times"></i></button>
    <div class="ndp-hero">
      <img src="${article.img}" alt="${article.title}">
      <div class="ndp-hero-overlay">
        <span class="ndp-badge">${article.tag}</span>
        <h2>${article.title}</h2>
        <div class="ndp-meta">
          <span><i class="fas fa-calendar-alt"></i> ${article.date}</span>
          <span><i class="fas fa-user"></i> Đăng bởi: ${article.author}</span>
          <span><i class="fas fa-eye"></i> ${article.views} lượt xem</span>
        </div>
      </div>
    </div>
    <div class="ndp-body">
      <div class="ndp-content">
        ${article.content}
      </div>
      
      <div class="ndp-share">
        <span><i class="fas fa-share-alt"></i> Chia sẻ bài viết:</span>
        <div class="ndp-share-btns">
          <button class="share-btn fb" onclick="if(typeof showToast === 'function') { showToast('Chia sẻ lên Facebook thành công!', 'success'); } else { alert('Facebook share mockup'); }"><i class="fab fa-facebook-f"></i></button>
          <button class="share-btn tw" onclick="if(typeof showToast === 'function') { showToast('Chia sẻ lên X (Twitter) thành công!', 'success'); } else { alert('Twitter share mockup'); }"><i class="fab fa-twitter"></i></button>
          <button class="share-btn copylink" onclick="navigator.clipboard.writeText(window.location.href); if(typeof showToast === 'function') { showToast('Đã sao chép liên kết bài viết!', 'success'); } else { alert('Copied!'); }"><i class="fas fa-link"></i></button>
        </div>
      </div>

      ${relatedHTML}

      <!-- Comments section -->
      <div class="ndp-comments-section">
        <h3><i class="fas fa-comments"></i> Bình luận</h3>
        <div class="ndp-comment-form">
          <input type="text" placeholder="Viết bình luận của bạn..." id="ndp-comment-input">
          <button onclick="submitNewsComment()"><i class="fas fa-paper-plane"></i> Gửi</button>
        </div>
        <div class="ndp-comments-list" id="ndp-comments-list">
          <div class="ndp-comment-item">
            <div class="ndp-comment-avatar"><i class="fas fa-user-circle"></i></div>
            <div class="ndp-comment-content">
              <h5>Hoàng Nam <span>2 giờ trước</span></h5>
              <p>Bài viết chia sẻ rất chi tiết và hữu ích! Đang mong chờ tựa game này từ lâu.</p>
            </div>
          </div>
          <div class="ndp-comment-item">
            <div class="ndp-comment-avatar"><i class="fas fa-user-circle"></i></div>
            <div class="ndp-comment-content">
              <h5>MinhTu_99 <span>5 giờ trước</span></h5>
              <p>Game này đồ họa đỉnh thật sự, máy mình GTX 1660 chắc chỉ kham nổi mức Medium 60fps.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  popup.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    overlay.classList.add('ndp-open');
  }, 20);
}

function injectNewsPopupDOM() {
  const el = document.createElement('div');
  el.id = 'ndp-overlay';
  el.className = 'ndp-overlay';
  el.innerHTML = `<div class="ndp-popup" id="ndp-popup" role="dialog" aria-modal="true"></div>`;
  document.body.appendChild(el);

  // Close when clicking overlay background
  el.addEventListener('click', (e) => {
    if (e.target === el) closeNewsDetail();
  });

  // Close when Escape pressed
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNewsDetail();
  });
}

function closeNewsDetail() {
  const overlay = document.getElementById('ndp-overlay');
  if (!overlay) return;
  overlay.classList.remove('ndp-open');
  document.body.style.overflow = '';
}

function submitNewsComment() {
  const input = document.getElementById('ndp-comment-input');
  if (!input || !input.value.trim()) return;

  const list = document.getElementById('ndp-comments-list');
  const commentText = input.value.trim();

  const newComment = document.createElement('div');
  newComment.className = 'ndp-comment-item';
  newComment.innerHTML = `
    <div class="ndp-comment-avatar"><i class="fas fa-user-circle"></i></div>
    <div class="ndp-comment-content">
      <h5>GameThủ_Việt <span>vừa xong</span></h5>
      <p>${commentText}</p>
    </div>
  `;
  list.insertBefore(newComment, list.firstChild);
  input.value = '';
  if (typeof showToast === 'function') {
    showToast('Đăng bình luận thành công!', 'success');
  }
}

/* ────────────────────────────────────────────
 
   16. SEARCH
───────────────────────────────────────────── */
/* --------------------------------------------
   16. SEARCH
--------------------------------------------- */
(function initSearch() {
  const input    = document.getElementById('search-input');
  const dropdown = document.getElementById('search-dropdown');
  const btn      = document.getElementById('search-btn');

  // Thêm dòng này để nếu không có thanh search (ở trang đăng ký) thì tự động bỏ qua, không bị lỗi form
  if (!input || !dropdown || !btn) return;

  function search(query) {
    if (!query.trim()) { dropdown.classList.remove('show'); return; }
    const results = gamesData.filter(g =>
      g.name.toLowerCase().includes(query.toLowerCase()) ||
      g.genre.toLowerCase().includes(query.toLowerCase())
    );
    if (!results.length) { dropdown.classList.remove('show'); return; }
    dropdown.innerHTML = results.map(g => `
      <div class="search-item" onclick="document.getElementById('search-input').value='';document.getElementById('search-dropdown').classList.remove('show'); if(typeof openGameDetail === 'function') { openGameDetail(${g.id}); }">
        <img src="${g.img}" alt="${g.name}" />
        <div>
          <strong>${g.name}</strong><br>
          <span>${g.disc > 0 ? fmt(g.sale) : 'Miễn phí'}</span>
        </div>
      </div>
    `).join('');
    dropdown.classList.add('show');
  }

  input.addEventListener('input', e => search(e.target.value));
  btn.addEventListener('click', () => search(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') search(input.value); });
  document.addEventListener('click', e => {
    if (!e.target.closest('.search-wrap')) dropdown.classList.remove('show');
  });
})();

/* ────────────────────────────────────────────
   17. FORM VALIDATION
───────────────────────────────────────────── */
(function initForm() {
  const form = document.getElementById('register-form');
  if (!form) return;

  // Password toggle
  document.querySelectorAll('.pw-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
      const target = document.getElementById(this.dataset.target);
      const isText = target.type === 'text';
      target.type = isText ? 'password' : 'text';
      this.querySelector('i').className = isText ? 'fas fa-eye' : 'fas fa-eye-slash';
    });
  });

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }
  function clearErrors() {
    form.querySelectorAll('.form-error').forEach(e => e.textContent = '');
    form.querySelectorAll('.error').forEach(e => e.classList.remove('error'));
  }
  function markError(inputId, errId, msg) {
    const inp = document.getElementById(inputId);
    if (inp) inp.classList.add('error');
    setError(errId, msg);
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    clearErrors();
    let valid = true;

    const fullname = form.fullname.value.trim();
    const username = form.username.value.trim();
    const email    = form.email.value.trim();
    const password = form.password.value;
    const confirm  = form['confirm-password'].value;
    const genres   = [...form['fav-games'].options].filter(o => o.selected);
    const terms    = form.terms.checked;

    if (!fullname) { markError('fullname','err-fullname','Vui lòng nhập họ và tên.'); valid=false; }
    if (fullname.length < 3) { markError('fullname','err-fullname','Họ tên phải có ít nhất 3 ký tự.'); valid=false; }

    if (!username) { markError('username','err-username','Vui lòng nhập tên đăng nhập.'); valid=false; }
    else if (!/^[a-zA-Z0-9_]{4,20}$/.test(username)) { markError('username','err-username','Tên đăng nhập 4–20 ký tự, chỉ dùng chữ, số, _'); valid=false; }

    if (!email) { markError('email','err-email','Vui lòng nhập email.'); valid=false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { markError('email','err-email','Email không hợp lệ.'); valid=false; }

    if (!password) { markError('password','err-password','Vui lòng nhập mật khẩu.'); valid=false; }
    else if (password.length < 8) { markError('password','err-password','Mật khẩu ít nhất 8 ký tự.'); valid=false; }
    else if (!/[A-Z]/.test(password)) { markError('password','err-password','Mật khẩu cần có ít nhất 1 chữ hoa.'); valid=false; }
    else if (!/[0-9]/.test(password)) { markError('password','err-password','Mật khẩu cần có ít nhất 1 chữ số.'); valid=false; }

    if (!confirm) { markError('confirm-password','err-confirm','Vui lòng xác nhận mật khẩu.'); valid=false; }
    else if (password !== confirm) { markError('confirm-password','err-confirm','Mật khẩu xác nhận không khớp.'); valid=false; }

    if (genres.length === 0) { setError('err-genres','Vui lòng chọn ít nhất 1 thể loại yêu thích.'); valid=false; }

    if (!terms) { setError('err-terms','Bạn phải đồng ý với điều khoản dịch vụ.'); valid=false; }

    if (valid) {
      openPopup('success-popup');
      form.reset();
    }
  });
})();

/* ────────────────────────────────────────────
/* --------------------------------------------
   18. POPUP HELPERS (Chuyển từ script.js sang)
--------------------------------------------- */
function openPopup(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow='hidden'; }
}
function closePopup(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow=''; }
}
// Close popup on overlay click
document.querySelectorAll('.popup-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) closePopup(this.id);
  });
});

/* ────────────────────────────────────────────
   19. TOAST NOTIFICATION
───────────────────────────────────────────── */
function showToast(msg, type='info') {
  // Remove existing
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = msg;
  toast.style.cssText = `
    position:fixed; bottom:80px; left:28px; z-index:9999;
    background:${type==='success' ? 'linear-gradient(135deg,#00d97e,#009f5e)' : 'linear-gradient(135deg,var(--neon-blue),var(--purple))'};
    color:#fff; padding:14px 22px; border-radius:10px;
    font-weight:600; font-size:.88rem; max-width:320px;
    box-shadow:0 8px 32px rgba(0,0,0,0.4);
    animation:slideInLeft .4s ease, fadeOutLeft .4s ease 3s forwards;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}

// Inject toast animation
const toastStyles = document.createElement('style');
toastStyles.textContent = `
  @keyframes slideInLeft { from{opacity:0;transform:translateX(-60px)} to{opacity:1;transform:translateX(0)} }
  @keyframes fadeOutLeft { to{opacity:0;transform:translateX(-60px)} }
`;
document.head.appendChild(toastStyles);

/* ────────────────────────────────────────────
   20. INTERSECTION OBSERVER (Reveal items)
───────────────────────────────────────────── */
function observeReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-item:not(.visible)').forEach(el => io.observe(el));
}

/* ────────────────────────────────────────────
   21. SMOOTH SCROLL for all anchor links
───────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    try {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior:'smooth', block:'start' });
      }
    } catch (err) {
      console.warn('Smooth scroll failed for selector:', href, err);
    }
  });
});

/* ────────────────────────────────────────────
   CODE THÊM VÀO JAVASCRIPT – TẤT CẢ GAME
   (Section "Tất Cả Game" – Steam Store Style)
───────────────────────────────────────────── */

// ── Data cho "Tất Cả Game" (12+ game) ──
let allGamesData = JSON.parse(localStorage.getItem('umia_all_games'));
if (!allGamesData) {
  allGamesData = [
    { id:101, name:'Cyberpunk 2077',          genre:'RPG',       tags:['RPG','Action'],             price:799000,  sale:239700,  disc:70, rating:4.5, img:'images/Cyberpunk 2077.jpg', badge:'HOT' },
    { id:102, name:'Elden Ring',              genre:'RPG',       tags:['RPG','Action'],             price:999000,  sale:499500,  disc:50, rating:5,   img:'images/Elden Ring.jpg', badge:'HOT' },
    { id:103, name:'Red Dead Redemption 2',   genre:'Adventure', tags:['Adventure'],                price:699000,  sale:279600,  disc:60, rating:5,   img:'images/Red Dead Redemption.jpg', badge:'SALE' },
    { id:104, name:'God of War: Ragnarök',    genre:'Action',    tags:['Action','Adventure'],       price:899000,  sale:674250,  disc:25, rating:5,   img:'images/God of War.jpg', badge:'NEW' },
    { id:105, name:'Hogwarts Legacy',         genre:'RPG',       tags:['RPG','Adventure'],          price:799000,  sale:559300,  disc:30, rating:4,   img:'images/Hogwarts Legacy.jpg', badge:'HOT' },
    { id:106, name:'Counter-Strike 2',        genre:'FPS',       tags:['FPS'],                      price:0,       sale:0,       disc:0,  rating:4,   img:'images/Counter-Strike 2.jpg', badge:'FREE' },
    { id:107, name:'Starfield',               genre:'RPG',       tags:['RPG','Adventure'],          price:849000,  sale:594300,  disc:30, rating:3.5, img:'images/Starfield.jpg', badge:'NEW' },
    { id:108, name:"Baldur's Gate 3",         genre:'RPG',       tags:['RPG','Strategy'],           price:899000,  sale:449500,  disc:50, rating:5,   img:'images/Baldurs Gate 3.jpg', badge:'HOT' },
    { id:109, name:'Alan Wake 2',             genre:'Horror',    tags:['Horror','Adventure'],       price:749000,  sale:449400,  disc:40, rating:4.5, img:'images/Alan Wake 2.jpg', badge:'NEW' },
    { id:110, name:"Assassin's Creed Mirage", genre:'Action',    tags:['Action','Adventure'],       price:699000,  sale:349500,  disc:50, rating:4,   img:'images/Assassins Creed Mirage.jpg', badge:'SALE' },
    { id:111, name:'The Witcher 3',           genre:'RPG',       tags:['RPG','Adventure'],          price:499000,  sale:99800,   disc:80, rating:5,   img:'images/The Witcher 3.jpg', badge:'SALE' },
    { id:112, name:'Doom Eternal',            genre:'FPS',       tags:['FPS','Action'],             price:549000,  sale:137250,  disc:75, rating:4.5, img:'images/Doom Eternal.jpg', badge:'SALE' },
    { id:113, name:'Total War: Warhammer 3',  genre:'Strategy',  tags:['Strategy'],                 price:749000,  sale:374500,  disc:50, rating:4,   img:'images/Total War Warhammer 3.jpg', badge:'HOT' },
    { id:114, name:'FIFA 24',                 genre:'Sport',     tags:['Sport'],                    price:599000,  sale:419300,  disc:30, rating:3.5, img:'images/FIFA 24.jpg', badge:'NEW' },
    { id:115, name:'Resident Evil 4 Remake',  genre:'Horror',    tags:['Horror','Action'],          price:749000,  sale:524300,  disc:30, rating:5,   img:'images/Resident Evil 4 Remake.jpg', badge:'HOT' },
    { id:116, name:'Death Stranding 2',       genre:'Adventure', tags:['Adventure'],                price:799000,  sale:639200,  disc:20, rating:4,   img:'images/Death Stranding 2.jpg', badge:'NEW' },
  ];
  localStorage.setItem('umia_all_games', JSON.stringify(allGamesData));
}
window.allGamesData = allGamesData;

// ── Utility: Render star rating ──
function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) html += '<i class="fas fa-star"></i>';
    else if (rating >= i - 0.5) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}

// ── State ──
let agFiltered = [...allGamesData];
let agCurrentGenre = 'all';
let agCurrentSort  = 'default';
let agCurrentSearch = '';

// ── Render cards ──
function renderAllGames(data) {
  const grid  = document.getElementById('ag-grid');
  const empty = document.getElementById('ag-empty');
  const count = document.getElementById('ag-count-num');
  if (!grid) return;

  if (!data.length) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    if (count) count.textContent = 0;
    return;
  }

  empty.style.display = 'none';
  if (count) count.textContent = data.length;

  grid.innerHTML = data.map(g => {
    const badgeCls  = g.badge.toLowerCase();
    const isFree    = g.disc === 0 && g.price === 0;
    const priceHtml = isFree
      ? `<span class="ag-price-sale free-label">Miễn phí</span>`
      : g.disc > 0
        ? `<span class="ag-price-old">${fmt(g.price)}</span>
           <span class="ag-price-sale">${fmt(g.sale)}</span>`
        : `<span class="ag-price-sale">${fmt(g.price)}</span>`;

    return `
      <div class="ag-card" data-id="${g.id}">
        <div class="ag-card-img">
          <img src="${g.img}" alt="${g.name}" loading="lazy" />
          <span class="ag-badge ${badgeCls}">${g.badge}</span>
          ${g.disc > 0 ? `<span class="ag-disc-badge">-${g.disc}%</span>` : ''}
          <div class="ag-card-overlay"></div>
        </div>
        <div class="ag-card-body" style="position:relative;">
          <div class="ag-card-genre">${g.genre}</div>
          <div class="ag-card-name">${g.name}</div>
          <div class="ag-stars">
            ${renderStars(g.rating)}
            <span class="ag-star-count">(${g.rating})</span>
          </div>
          <div class="ag-price-row">${priceHtml}</div>
          <div class="ag-actions">
            <button class="ag-btn-detail ripple" onclick="showAgPopup(${g.id})"><i class="fas fa-info-circle"></i> Xem</button>
            <button class="ag-btn-buy ripple" onclick="addToCartGlobal('${g.id}', '${g.name.replace(/'/g,"\\'")}', ${g.disc > 0 ? g.sale : g.price}, '${g.img}')"><i class="fas fa-cart-plus"></i> Mua</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Trigger scroll-reveal animation staggered
  const cards = grid.querySelectorAll('.ag-card');
  cards.forEach((card, i) => {
    card.style.transition = `opacity 0.45s ease ${i * 55}ms, transform 0.45s ease ${i * 55}ms`;
    setTimeout(() => card.classList.add('ag-visible'), 30 + i * 55);
  });

  // Re-observe for intersection (scroll into view)
  agObserveCards();
}

// ── Intersection Observer for scroll-reveal ──
let agObserver = null;
function agObserveCards() {
  if (agObserver) agObserver.disconnect();
  const section = document.getElementById('all-games');
  if (!section) return;

  agObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = document.querySelectorAll('#ag-grid .ag-card');
        cards.forEach((card, i) => {
          setTimeout(() => card.classList.add('ag-visible'), i * 55);
        });
        agObserver.disconnect();
      }
    });
  }, { threshold: 0.05 });

  agObserver.observe(section);
}

// ── Filter + Sort logic ──
function applyAgFilters() {
  let result = [...allGamesData];

  // Search
  if (agCurrentSearch) {
    const q = agCurrentSearch.toLowerCase();
    result = result.filter(g =>
      g.name.toLowerCase().includes(q) ||
      g.genre.toLowerCase().includes(q) ||
      g.tags.some(t => t.toLowerCase().includes(q))
    );
  }

  // Genre tab
  if (agCurrentGenre !== 'all') {
    result = result.filter(g =>
      g.tags.some(t => t.toLowerCase() === agCurrentGenre.toLowerCase()) ||
      g.genre.toLowerCase() === agCurrentGenre.toLowerCase()
    );
  }

  // Sort
  switch (agCurrentSort) {
    case 'price-asc':
      result.sort((a, b) => (a.disc > 0 ? a.sale : a.price) - (b.disc > 0 ? b.sale : b.price));
      break;
    case 'price-desc':
      result.sort((a, b) => (b.disc > 0 ? b.sale : b.price) - (a.disc > 0 ? a.sale : a.price));
      break;
    case 'name-az':
      result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
      break;
  }

  agFiltered = result;
  renderAllGames(agFiltered);
}

// ── Show game detail popup ──
function showAgPopup(id) {
  if (typeof openGameDetail === 'function') {
    openGameDetail(id);
  }
}

// ── Init All Games UI ──
(function initAllGames() {
  // Wait for DOM
  document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('ag-search');
    const clearBtn    = document.getElementById('ag-clear-btn');
    const sortSel     = document.getElementById('ag-sort');
    const tabs        = document.querySelectorAll('.ag-tab');

    if (!searchInput) return;

    // Render initial
    const urlParams = new URLSearchParams(window.location.search);
    const genreParam = urlParams.get('genre');
    if (genreParam) {
      agCurrentGenre = genreParam;
      tabs.forEach(t => {
        if (t.dataset.genre.toLowerCase() === genreParam.toLowerCase()) {
          tabs.forEach(tab => tab.classList.remove('active'));
          t.classList.add('active');
        }
      });
      applyAgFilters();
    } else {
      renderAllGames(allGamesData);
    }

    // Search input
    searchInput.addEventListener('input', function() {
      agCurrentSearch = this.value.trim();
      clearBtn.classList.toggle('show', agCurrentSearch.length > 0);
      applyAgFilters();
    });

    // Clear button
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      agCurrentSearch = '';
      clearBtn.classList.remove('show');
      applyAgFilters();
    });

    // Genre tabs
    tabs.forEach(tab => {
      tab.addEventListener('click', function() {
        tabs.forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        agCurrentGenre = this.dataset.genre;
        applyAgFilters();
      });
    });

    // Sort
    sortSel.addEventListener('change', function() {
      agCurrentSort = this.value;
      applyAgFilters();
    });
  });
})();

/* ────────────────────────────────────────────
   END CODE THÊM VÀO JAVASCRIPT
───────────────────────────────────────────── */

/* ────────────────────────────────────────────
   INIT – Render everything on DOM ready
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderGames();
  renderNews();
  //renderGallery();
  observeReveal();

  // Feature cards and support cards initial observe
  setTimeout(observeReveal, 300);

  // Ripple on dynamic buttons
  document.addEventListener('click', function(e) {
    const btn = e.target.closest('.ripple');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const wave = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    wave.className = 'ripple-wave';
    wave.style.cssText = `
      position:absolute; border-radius:50%;
      background:rgba(255,255,255,0.3);
      transform:scale(0); animation:rippleAnim .6s linear;
      pointer-events:none;
      width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top  - size/2}px;
    `;
    btn.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());
  });

  // Show welcome toast after loader
  setTimeout(() => showToast('🎮 Chào mừng đến với UmiaGame Store!', 'success'), 2500);
});// JavaScript Document