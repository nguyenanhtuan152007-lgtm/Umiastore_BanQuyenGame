/* ============================================================
   Cửa hàng UmiaGame – tintuc.js
   Script cho Trang Tin tức | Bộ lọc, Tìm kiếm, Thanh bên
   ============================================================ */

'use strict';

// ── Cơ sở dữ liệu Tin tức ──
const newsPortalData = [
  {
    id: 1,
    tag: 'Tin game',
    category: 'tingame',
    title: 'GTA VI Chính Thức Xác Nhận Ra Mắt: Mọi Thứ Bạn Cần Biết',
    excerpt: 'Rockstar Games cuối cùng đã công bố thời điểm phát hành cho GTA VI cùng nhiều thông tin hé lộ về bối cảnh Vice City hiện đại và hệ thống hai nhân vật chính đầu tiên.',
    content: `<p>Sau nhiều năm mong mỏi, Rockstar Games đã chính thức xác nhận ngày phát hành cho Grand Theft Auto VI (GTA VI) vào mùa thu năm 2025. Đoạn trailer đầu tiên đã làm nổ tung các mạng xã hội với hình ảnh hoành tráng của thành phố Vice City phiên bản hiện đại, rực rỡ ánh đèn neon và vô cùng sống động.</p>
    <p>Điểm nhấn lớn nhất là sự xuất hiện của hai nhân vật chính Lucia và Jason, lấy cảm hứng từ cặp đôi tội phạm khét tiếng Bonnie và Clyde. Người chơi sẽ được trải nghiệm cốt truyện đầy kịch tính, các pha rượt đuổi nghẹt thở và một thế giới mở rộng lớn chưa từng có, hứa hẹn đặt ra chuẩn mực mới cho ngành công nghiệp game thế giới.</p>
    <blockquote>"GTA VI không chỉ là một tựa game, nó là một sự kiện văn hóa đại chúng." - Trích dẫn từ giới chuyên môn.</blockquote>
    <p>Hãy cùng chuẩn bị dung lượng ổ cứng vì tựa game này được dự đoán sẽ ngốn ít nhất 150GB SSD và yêu cầu cấu hình không hề dễ thở!</p>`,
    date: '01/12/2024',
    author: 'GameNews',
    views: '45.3K',
    img: 'images/GTA VI.jpg',
    isHero: true
  },
  {
    id: 2,
    tag: 'Review',
    category: 'review',
    title: 'Black Myth: Wukong - Siêu Phẩm Hành Động Xứng Tầm Kỳ Quan Công Nghệ',
    excerpt: 'Hành trình Tây Du Ký đầy sáng tạo với nền đồ họa Unreal Engine 5 đỉnh cao đã hoàn toàn chinh phục cộng đồng game thủ và truyền thông toàn cầu.',
    content: `<p>Black Myth: Wukong đã thực sự tạo nên một cơn địa chấn toàn cầu ngay khi ra mắt. Tựa game nhập vai hành động đến từ nhà phát triển Game Science không chỉ tôn vinh tác phẩm văn học kinh điển Tây Du Ký mà còn nâng tầm nó bằng đồ họa Unreal Engine 5 đỉnh cao.</p>
    <p>Với lối chơi hành động tốc độ cao kết hợp giữa phong cách Souls-like và phiêu lưu truyền thống, bạn sẽ vào vai Thiên Mệnh Nhân (The Destined One) lên đường tìm lại các lục căn của Tề Thiên Đại Thánh. Các trận chiến đấu boss được thiết kế vô cùng mãn nhãn, nghệ thuật tạo hình quái vật độc đáo mang đậm bản sắc văn hóa phương Đông.</p>
    <p>Tựa game nhận được điểm số gần như tuyệt đối từ các chuyên trang đánh giá uy tín và đạt doanh thu kỷ lục chỉ sau vài ngày ra mắt, xứng đáng là một trong những ứng cử viên nặng ký nhất cho danh hiệu Game of the Year.</p>`,
    date: '20/11/2024',
    author: 'GameInside',
    views: '52.4K',
    img: 'images/Monkey King GIF by NVIDIA GeForce.gif',
    isHero: false
  },
  {
    id: 3,
    tag: 'Review',
    category: 'review',
    title: 'Elden Ring: Shadow of the Erdtree – Masterpiece hay Overrated?',
    excerpt: 'Chúng tôi đã dành hơn 80 giờ để khám phá vùng đất bóng tối Land of Shadow. Liệu bản mở rộng đắt giá này có xứng đáng với mong đợi?',
    content: `<p>Shadow of the Erdtree là chương DLC lớn nhất và duy nhất của Elden Ring, đưa người chơi đến với Land of Shadow - vùng đất bị che giấu khỏi cây thế giới Erdtree. Dưới sự dẫn dắt của á thần Miquella, người chơi sẽ khám phá những bí mật đen tối nhất của Nữ hoàng Marika.</p>
    <p>Về gameplay, bản mở rộng mang đến độ khó vượt trội thách thức ngay cả những game thủ kỳ cựu. Bản đồ được thiết kế đa tầng tinh xảo cùng hàng loạt boss mới siêu mạnh như Messmer the Impaler hay Consort Radahn. Dù nhận nhiều ý kiến trái chiều về độ khó có phần "quá đà", đây vẫn là một tuyệt tác nghệ thuật không thể bỏ qua đối với fan của dòng game Souls-like.</p>`,
    date: '10/12/2024',
    author: 'GameReview',
    views: '28.9K',
    img: 'images/Elden Ring.jpg',
    isHero: false
  },
  {
    id: 4,
    tag: 'Khuyến mãi',
    category: 'khuyenmai',
    title: 'Steam Winter Sale 2024: Danh Sách Game Đáng Mua Nhất',
    excerpt: 'Mùa sale lớn nhất năm của Steam đã chính thức khởi động. Tổng hợp những deal cực hời giảm sâu đến 90% dành cho các game thủ.',
    content: `<p>Đến hẹn lại lên, Steam Winter Sale 2024 đã chính thức đổ bộ mang theo hàng vạn deal giảm giá sâu chưa từng có. Đây là cơ hội vàng để các game thủ lấp đầy thư viện game của mình trước thềm năm mới.</p>
    <p>Các siêu phẩm như Cyberpunk 2077, Red Dead Redemption 2, hay Elden Ring đều ghi nhận mức giảm giá kỷ lục từ 50% đến 70%. Bên cạnh đó, các tựa game indie chất lượng như Hades, Hollow Knight, hay Celeste cũng có mức giá cực kỳ rẻ chỉ từ vài chục nghìn đồng. Hãy nhanh tay nạp ví Steam để không bỏ lỡ đợt ưu đãi lớn nhất năm này nhé!</p>`,
    date: '05/12/2024',
    author: 'UmiaGame',
    views: '22.1K',
    img: 'images/Steam Winter Sale 2024.jpg',
    isHero: false
  },
  {
    id: 5,
    tag: 'Top game',
    category: 'topgame',
    title: '10 Game PC Hay Nhất Năm 2024 Mà Bạn Không Thể Bỏ Lỡ',
    excerpt: 'Danh sách tổng hợp 10 siêu phẩm PC đạt điểm số cao kỷ lục trong năm nay, từ bom tấn AAA hoành tráng đến những game indie đầy nghệ thuật.',
    content: `<p>Năm 2024 là một năm bùng nổ của thị trường game PC với hàng loạt bom tấn chất lượng ra mắt. Từ game thế giới mở hành động đến những tác phẩm độc lập tinh tế, dưới đây là danh sách 10 tựa game xuất sắc nhất năm:</p>
    <ul>
      <li><strong>Black Myth: Wukong</strong> - Kiệt tác hành động RPG thế giới.</li>
      <li><strong>Elden Ring: Shadow of the Erdtree</strong> - Bản mở rộng đỉnh cao.</li>
      <li><strong>Helldivers 2</strong> - Game bắn súng co-op vui nhộn và kịch tính nhất năm.</li>
      <li><strong>Balatro</strong> - Tựa game thẻ bài xây dựng bộ bài poker gây nghiện.</li>
      <li><strong>Alan Wake 2</strong> - Tuyệt phẩm kinh dị tâm lý đỉnh cao.</li>
    </ul>
    <p>Dù gu game của bạn là gì, danh sách này chắc chắn sẽ có ít nhất một tựa game khiến bạn mê mẩn hàng chục giờ liền.</p>`,
    date: '28/11/2024',
    author: 'UmiaGame',
    views: '18.7K',
    img: 'images/10 Game PC Hay Nhất Năm 2024.jpg',
    isHero: false
  },
  {
    id: 6,
    tag: 'Tin game',
    category: 'tingame',
    title: 'Cyberpunk 2077: Phantom Liberty – DLC Đỉnh Cao Về Nhập Vai',
    excerpt: 'CD Projekt Red đã hồi sinh tựa game xuất sắc với bản mở rộng Phantom Liberty đầy kịch tính, bổ sung khu vực Dogtown cùng dàn nhân vật ấn tượng.',
    content: `<p>Phantom Liberty là bản mở rộng cốt truyện mang phong cách gián điệp viễn tưởng vô cùng kịch tính dành cho Cyberpunk 2077. Bạn sẽ tiếp tục vào vai V, bước chân vào Dogtown - một khu vực ngoài vòng pháp luật đầy nguy hiểm để giải cứu Tổng thống Hữu bang Mới.</p>
    <p>Sự góp mặt của tài tử Idris Elba trong vai đặc vụ Solomon Reed cùng cốt truyện đen tối, nhiều nút thắt bất ngờ đã biến Phantom Liberty thành một trong những DLC hay nhất mọi thời đại. Đi kèm với bản cập nhật 2.0 thay đổi hoàn toàn hệ thống kỹ năng và chiến đấu bằng xe cộ, Cyberpunk 2077 giờ đây đã hoàn thiện và đáng chơi hơn bao giờ hết.</p>`,
    date: '15/12/2024',
    author: 'Admin',
    views: '32.5K',
    img: 'images/Cyberpunk 2077.jpg',
    isHero: false
  },
  {
    id: 7,
    tag: 'Hướng dẫn',
    category: 'huongdan',
    title: 'Hướng dẫn: Cách tối ưu đồ họa và FPS cực đỉnh cho Black Myth: Wukong',
    excerpt: 'Chia sẻ các thiết lập tối ưu để tăng từ 20% đến 40% chỉ số FPS trên PC mà không làm suy giảm chất lượng hình ảnh đáng kể.',
    content: `<p>Black Myth: Wukong sở hữu nền đồ họa Unreal Engine 5 cực kỳ lộng lẫy nhưng cũng vô cùng ngốn phần cứng. Để có trải nghiệm mượt mà 60 FPS mà không làm giảm đi vẻ đẹp của game, hãy áp dụng các thiết lập đồ họa tối ưu sau:</p>
    <ol>
      <li><strong>Shadow Quality (Chất lượng bóng đổ):</strong> Nên để Medium hoặc High. Thiết lập này ngốn rất nhiều tài nguyên card đồ họa.</li>
      <li><strong>Global Illumination:</strong> Để Medium để lấy lại lượng FPS lớn mà không ảnh hưởng nhiều đến ánh sáng chung.</li>
      <li><strong>Super Resolution:</strong> Sử dụng DLSS (Nvidia), FSR (AMD) hoặc TSR với mức scale khoảng 60-70% kết hợp Frame Generation để tối đa hóa hiệu năng.</li>
    </ol>
    <p>Áp dụng các cài đặt trên sẽ giúp FPS của bạn tăng từ 25% đến 40% tùy cấu hình máy.</p>`,
    date: '22/11/2024',
    author: 'TuanGamer',
    views: '15.2K',
    img: 'images/Black Myth Wukong.jpg',
    isHero: false
  },
  {
    id: 8,
    tag: 'Hướng dẫn',
    category: 'huongdan',
    title: 'Hướng dẫn: Mẹo vượt qua boss khó nhất trong Elden Ring - Shadow of the Erdtree',
    excerpt: 'Cẩm nang chi tiết về build đồ, chọn vũ khí, linh hồn triệu hồi và hướng dẫn né chiêu của boss cuối Consort Radahn cực kỳ khó nhằn.',
    content: `<p>Consort Radahn là con boss cuối cùng trong Shadow of the Erdtree và được coi là thử thách khó nhằn nhất trong lịch sử các game của FromSoftware. Để đánh bại được vị tướng quân dũng mãnh này, bạn cần lưu ý một số mẹo sau:</p>
    <p><strong>Cấu hình trang bị:</strong> Khuyên dùng khiên lớn (Greatshield) như Fingerprint Stone Shield kết hợp giáo dài (Spear) để vừa đâm vừa thủ. Sử dụng các trang bị kháng sát thương thánh (Holy damage) vì Radahn ở pha 2 sẽ gây lượng sát thương thánh cực lớn.</p>
    <p><strong>Lối chơi:</strong> Luôn áp sát Radahn ở pha 2. Việc lùi xa chỉ khiến các tia sáng thánh của hắn dễ trúng bạn hơn. Sử dụng linh hồn Mimic Tear để phân tán sự chú ý và tranh thủ hồi máu khi cần.</p>`,
    date: '12/12/2024',
    author: 'TuanGamer',
    views: '14.8K',
    img: 'images/Elden Ring_2.jpg',
    isHero: false
  },
  {
    id: 9,
    tag: 'Tin game',
    category: 'tingame',
    title: 'Sony Hé Lộ Cấu Hình Và Ngày Mở Bán PlayStation 5 Pro',
    excerpt: 'Phiên bản cải tiến giữa thế hệ PS5 Pro hứa hẹn mang lại hiệu suất dựng hình Ray Tracing gấp đôi cùng công nghệ siêu lấy mẫu AI PSSR mới.',
    content: `<p>Sony đã chính thức công bố PlayStation 5 Pro (PS5 Pro) với những nâng cấp phần cứng vượt trội tập trung vào ba trụ cột lớn: GPU lớn hơn, công nghệ Ray Tracing nâng cao và siêu lấy mẫu hình ảnh bằng AI (PSSR).</p>
    <p>Với PS5 Pro, game thủ sẽ không còn phải đắn đo lựa chọn giữa chế độ Performance (60 FPS) hay Fidelity (4K đồ họa đẹp) nữa. Máy sẽ hỗ trợ cả hai cùng lúc cho các tựa game được tối ưu hóa. Mức giá mở bán dự kiến là 699 USD và sẽ lên kệ vào cuối năm nay.</p>`,
    date: '08/12/2024',
    author: 'TechReporter',
    views: '11.4K',
    img: 'images/bg3.jpg',
    isHero: false
  },
  {
    id: 10,
    tag: 'Khuyến mãi',
    category: 'khuyenmai',
    title: 'Epic Games Store Tặng Miễn Phí Bộ Đôi Siêu Phẩm Tuần Này',
    excerpt: 'Nhận ngay vĩnh viễn hai tựa game chất lượng cực tốt trị giá gần 1 triệu đồng bắt đầu từ tối thứ Năm tuần này trên nền tảng Epic Games Store.',
    content: `<p>Epic Games Store tiếp tục chiến dịch thu hút người dùng bằng cách tặng miễn phí những tựa game chất lượng cao hàng tuần. Tuần này, hai tựa game bom tấn sẽ được mở khóa hoàn toàn miễn phí để bạn nhận vĩnh viễn.</p>
    <p>Chỉ cần đăng nhập vào tài khoản Epic Games, nhấn Get và xác nhận đơn hàng 0đ trước 23h thứ Năm tuần sau là game sẽ nằm mãi mãi trong thư viện của bạn. Hãy rủ ngay bạn bè cùng nhận để lập đội co-op chiến game cuối tuần nhé!</p>`,
    date: '06/12/2024',
    author: 'SaleHunter',
    views: '9.3K',
    img: 'images/bg4.jpg',
    isHero: false
  },
  {
    id: 11,
    tag: 'Top game',
    category: 'topgame',
    title: 'Top 5 Game Co-op Chơi Cùng Bạn Bè Cực Vui Mùa Cuối Năm',
    excerpt: 'Nếu bạn đang tìm kiếm những tựa game để thắt chặt tinh thần đồng đội hoặc pha trò giải trí cùng nhóm bạn thân thì đây là lựa chọn hoàn hảo.',
    content: `<p>Chơi game một mình rất thú vị, nhưng chơi cùng bạn bè còn mang lại tiếng cười sảng khoái hơn gấp bội. Dưới đây là top 5 tựa game co-op tuyệt vời nhất để bạn và hội bạn thân quẩy hết mình dịp cuối năm:</p>
    <ul>
      <li><strong>Helldivers 2</strong> - Giải phóng ngân hà cùng đồng đội trong những pha bắn nhầm đầy hài hước.</li>
      <li><strong>It Takes Two</strong> - Tuyệt tác co-op 2 người bắt buộc phải phối hợp ăn ý để vượt qua thử thách.</li>
      <li><strong>Overcooked! All You Can Eat</strong> - Nơi tình bạn bị thử thách cực hạn trong căn bếp hỗn loạn.</li>
      <li><strong>Lethal Company</strong> - Gom phế liệu trên mặt trăng bỏ hoang đầy rẫy quái vật rùng rợn.</li>
    </ul>
    <p>Hãy lập team, mở Discord và bắt đầu những giờ phút giải trí cực kỳ vui nhộn ngay thôi!</p>`,
    date: '30/11/2024',
    author: 'UmiaGame',
    views: '16.5K',
    img: 'images/FIFA 24.jpg',
    isHero: false
  }
];

// ── State variables ──
let currentCategory = 'all';
let currentSearchQuery = '';

// ── Initializer ──
document.addEventListener('DOMContentLoaded', () => {
  // Render initial components
  renderHeroBanner();
  renderLatestNewsGrid();
  renderMostViewedSidebar();
  initCategoryFilter();
  initSearchFilter();
  initNewsletterForm();
  initPopularTags();
});

// ── Render Hero Banner ──
function renderHeroBanner() {
  const heroWrapper = document.getElementById('news-hero-container');
  if (!heroWrapper) return;

  // Find the designated hero article
  const heroArticle = newsPortalData.find(n => n.isHero) || newsPortalData[0];
  if (!heroArticle) return;

  heroWrapper.innerHTML = `
    <div class="news-hero-banner reveal-item" onclick="openNewsDetail(${heroArticle.id})" style="cursor: pointer;">
      <div class="news-hero-img-wrap">
        <img class="news-hero-img" src="${heroArticle.img}" alt="${heroArticle.title}">
      </div>
      <div class="news-hero-overlay">
        <span class="news-hero-badge"><i class="fas fa-fire"></i> ${heroArticle.tag}</span>
        <h1 class="news-hero-title">${heroArticle.title}</h1>
        <p class="news-hero-excerpt">${heroArticle.excerpt}</p>
        <div class="news-hero-meta">
          <span><i class="fas fa-calendar-alt"></i> ${heroArticle.date}</span>
          <span><i class="fas fa-user"></i> Đăng bởi: ${heroArticle.author}</span>
          <span><i class="fas fa-eye"></i> ${heroArticle.views} lượt xem</span>
        </div>
      </div>
    </div>
  `;
}

// ── Render Latest News Grid (Filtered) ──
function renderLatestNewsGrid() {
  const grid = document.getElementById('latest-news-grid');
  if (!grid) return;

  // Filter based on category and search query
  let filteredNews = newsPortalData.filter(item => {
    // Category match
    const categoryMatch = currentCategory === 'all' || item.category === currentCategory;
    
    // Search match
    const searchMatch = !currentSearchQuery || 
      item.title.toLowerCase().includes(currentSearchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(currentSearchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(currentSearchQuery.toLowerCase());
      
    return categoryMatch && searchMatch;
  });

  // Render cards
  if (filteredNews.length === 0) {
    grid.innerHTML = `
      <div class="latest-news-empty">
        <i class="fas fa-search-minus"></i>
        <h3>Không tìm thấy bài viết nào</h3>
        <p>Thử tìm kiếm từ khóa khác hoặc chuyển danh mục xem sao nhé!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredNews.map((n, idx) => `
    <div class="news-card reveal-item" style="animation-delay: ${idx * 0.05}s">
      <div class="news-img" onclick="openNewsDetail(${n.id})" style="cursor: pointer;">
        <img src="${n.img}" alt="${n.title}" loading="lazy">
        <span class="news-tag">${n.tag}</span>
      </div>
      <div class="news-body">
        <div class="news-meta">
          <span><i class="fas fa-calendar"></i>${n.date}</span>
          <span><i class="fas fa-eye"></i>${n.views}</span>
        </div>
        <h3 onclick="openNewsDetail(${n.id})" style="cursor: pointer;">${n.title}</h3>
        <p>${n.excerpt}</p>
        <a href="#" class="btn-read" onclick="event.preventDefault(); openNewsDetail(${n.id});"><i class="fas fa-arrow-right"></i> Đọc thêm</a>
      </div>
    </div>
  `).join('');

  // Apply stagger reveal
  setTimeout(() => {
    const cards = grid.querySelectorAll('.news-card');
    cards.forEach((card, idx) => {
      setTimeout(() => card.classList.add('visible'), idx * 60);
    });
  }, 50);
}

// ── Render Sidebar: Most Viewed Articles ──
function renderMostViewedSidebar() {
  const sidebarList = document.getElementById('most-viewed-list');
  if (!sidebarList) return;

  // Parse views string (e.g. "45.3K" -> 45.3) and sort descending
  const sortedArticles = [...newsPortalData].sort((a, b) => {
    const viewsA = parseFloat(a.views.replace('K', '')) * 1000;
    const viewsB = parseFloat(b.views.replace('K', '')) * 1000;
    return viewsB - viewsA;
  });

  // Take top 5
  const topArticles = sortedArticles.slice(0, 5);

  sidebarList.innerHTML = topArticles.map(n => `
    <a href="#" class="most-viewed-item" onclick="event.preventDefault(); openNewsDetail(${n.id});">
      <div class="most-viewed-img-wrap">
        <img class="most-viewed-img" src="${n.img}" alt="${n.title}" loading="lazy">
      </div>
      <div class="most-viewed-info">
        <h4 class="most-viewed-title">${n.title}</h4>
        <div class="most-viewed-meta">
          <span><i class="fas fa-calendar-alt"></i> ${n.date}</span>
          <span><i class="fas fa-eye"></i> ${n.views}</span>
        </div>
      </div>
    </a>
  `).join('');
}

// ── Category Filters Setup ──
function initCategoryFilter() {
  const tabs = document.querySelectorAll('.news-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // Toggle active states
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      // Update state and re-render
      currentCategory = this.dataset.category;
      renderLatestNewsGrid();
    });
  });
}

// ── Search Logic Setup ──
function initSearchFilter() {
  const searchInput = document.getElementById('news-search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', function() {
    currentSearchQuery = this.value.trim();
    renderLatestNewsGrid();
  });
}

// ── Newsletter Submit Setup ──
function initNewsletterForm() {
  const form = document.getElementById('news-newsletter-form');
  const input = document.getElementById('news-newsletter-email');
  if (!form || !input) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();

    // Simple email verification
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      if (typeof showToast === 'function') {
        showToast('⚠️ Vui lòng nhập địa chỉ email hợp lệ.', 'error');
      } else {
        alert('Vui lòng nhập địa chỉ email hợp lệ.');
      }
      return;
    }

    // Success subscription
    if (typeof showToast === 'function') {
      showToast('🎉 Đăng ký thành công! Bạn sẽ nhận được bản tin hàng tuần.', 'success');
    } else {
      alert('Đăng ký thành công!');
    }
    input.value = '';
  });
}

// ── Tag Cloud Click Setup ──
function initPopularTags() {
  const tags = document.querySelectorAll('.tag-cloud a');
  const searchInput = document.getElementById('news-search-input');
  
  tags.forEach(tag => {
    tag.addEventListener('click', function(e) {
      e.preventDefault();
      const tagText = this.textContent.replace('#', '');
      
      // Update search input and filter
      if (searchInput) {
        searchInput.value = tagText;
        currentSearchQuery = tagText;
        renderLatestNewsGrid();
        
        // Scroll to search or news grid
        document.getElementById('latest-news-section').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ============================================================
   NEWS DETAIL POPUP (Giao diện đọc thêm)
   ============================================================ */

function openNewsDetail(newsId) {
  const article = newsPortalData.find(n => n.id === newsId);
  if (!article) return;

  if (!document.getElementById('ndp-overlay')) {
    injectNewsPopupDOM();
  }

  const overlay = document.getElementById('ndp-overlay');
  const popup = document.getElementById('ndp-popup');

  // Related articles (articles in the same category, excluding current)
  const related = newsPortalData
    .filter(n => n.category === article.category && n.id !== article.id)
    .slice(0, 3);

  const relatedHTML = related.length > 0 ? `
    <div class="ndp-related-section">
      <h3><i class="fas fa-link"></i> Tin tức liên quan</h3>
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
