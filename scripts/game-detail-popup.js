/* ============================================================
   game-detail-popup.js
   Popup Chi Tiết Game – UmiaGame Store
   Dùng chung cho allgame.html và khuyenmai.html
   ============================================================ */

/* ──────────────────────────────────────────────
   DỮ LIỆU CHI TIẾT MỞ RỘNG (extended detail DB)
   Mỗi id tương ứng với allGamesData / gamesData
────────────────────────────────────────────── */
const gameDetailDB = {
  // ── allGamesData (id 101–116) ──
  101: {
    developer: 'CD Projekt Red', publisher: 'CD Projekt',
    releaseDate: '10/12/2020', platform: ['PC', 'PS5', 'Xbox Series X'],
    languages: ['Tiếng Anh', 'Tiếng Việt (phụ đề)'],
    tags: ['RPG', 'Open World', 'Cyberpunk', 'Action', 'Sci-Fi'],
    description: 'Cyberpunk 2077 là một tựa game nhập vai hành động thế giới mở lấy bối cảnh tại Night City – thành phố tương lai đầy ắp công nghệ và tội phạm. Bạn vào vai V, một lính đánh thuê bí ẩn đang tìm kiếm bộ cấy ghép thần kinh độc nhất vô nhị với khả năng bất tử.',
    screenshots: [
      'images/Cyberpunk 2077_1.jpg',
      'images/Cyberpunk 2077_2.jpg',
      'images/Cyberpunk 2077_3.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'Intel Core i7-6700K', ram:'12 GB', gpu:'GTX 1060 6GB', storage:'70 GB SSD' },
      rec:  { os:'Windows 10/11 (64-bit)', cpu:'Intel Core i7-12700K', ram:'16 GB', gpu:'RTX 3080', storage:'70 GB NVMe SSD' },
    },
    features: ['Single-player', 'Cốt truyện sâu sắc', 'Thế giới mở khổng lồ', 'Tùy chỉnh nhân vật', 'DLC Phantom Liberty'],
    awards: ['Game of the Year nominee 2020', 'BAFTA Best Narrative'],
    playtime: '~80 giờ (chính + phụ)', rating: 4.5, reviewCount: 128540,
  },
  102: {
    developer: 'FromSoftware', publisher: 'Bandai Namco',
    releaseDate: '25/02/2022', platform: ['PC', 'PS4', 'PS5', 'Xbox'],
    languages: ['Tiếng Anh', 'Tiếng Nhật', 'Tiếng Pháp'],
    tags: ['Action RPG', 'Souls-like', 'Fantasy', 'Open World', 'Hardcore'],
    description: 'Elden Ring là tuyệt tác của FromSoftware kết hợp với nhà văn George R.R. Martin. Khám phá Lands Between – vùng đất bí ẩn đầy quái vật và bí ẩn lịch sử. Chỉ người đủ kiên nhẫn và kỹ năng mới có thể trở thành Elden Lord.',
    screenshots: [
      'images/Elden Ring_1.jpg',
      'images/Elden Ring_2.jpg',
      'images/Elden Ring_3.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10/11', cpu:'Intel Core i5-8600K', ram:'12 GB', gpu:'GTX 1070 8GB', storage:'60 GB SSD' },
      rec:  { os:'Windows 10/11', cpu:'Intel Core i7-8700K', ram:'16 GB', gpu:'RTX 2080', storage:'60 GB NVMe SSD' },
    },
    features: ['Single-player', 'Multiplayer Co-op', 'PvP', 'Boss battles', 'DLC Shadow of the Erdtree'],
    awards: ['Game of the Year 2022 – The Game Awards', 'Best RPG 2022'],
    playtime: '~60 giờ (main) / ~120 giờ (100%)', rating: 5, reviewCount: 245100,
  },
  103: {
    developer: 'Rockstar Games', publisher: 'Rockstar Games',
    releaseDate: '05/12/2019', platform: ['PC', 'PS4', 'Xbox One'],
    languages: ['Tiếng Anh', 'Tiếng Tây Ban Nha', 'Tiếng Pháp'],
    tags: ['Adventure', 'Open World', 'Western', 'Story Rich', 'Action'],
    description: 'Red Dead Redemption 2 là câu chuyện sử thi về Arthur Morgan và băng nhóm Van der Linde trong buổi bình minh của thế kỷ 20. Đây là một trong những tựa game có cốt truyện cảm xúc nhất từ trước đến nay với thế giới mở sống động chưa từng thấy.',
    screenshots: [
      'images/Red Dead Redemption_1.jpg',
      'images/Red Dead Redemption_2.jpg',
      'images/Red Dead Redemption_3.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10', cpu:'Intel Core i7-4770K', ram:'12 GB', gpu:'GTX 1060 6GB', storage:'150 GB SSD' },
      rec:  { os:'Windows 10', cpu:'Intel Core i7-8700K', ram:'16 GB', gpu:'RTX 2080', storage:'150 GB NVMe SSD' },
    },
    features: ['Single-player', 'Online Multiplayer', 'Story-driven', 'Thế giới mở sống động'],
    awards: ['BAFTA Game of the Year 2019', 'Golden Joystick – Best Storytelling'],
    playtime: '~50 giờ (main) / ~170 giờ (100%)', rating: 5, reviewCount: 312000,
  },
  104: {
    developer: 'Santa Monica Studio', publisher: 'Sony Interactive',
    releaseDate: '09/11/2022', platform: ['PC', 'PS4', 'PS5'],
    languages: ['Tiếng Anh', 'Tiếng Việt (phụ đề)'],
    tags: ['Action', 'Adventure', 'Mythology', 'Story Rich'],
    description: 'God of War: Ragnarök tiếp nối cuộc hành trình của Kratos và Atreus khi Fimbulwinter ập đến. Cuộc chiến với các vị thần Norse đỉnh cao, cốt truyện cảm xúc sâu sắc và gameplay hoàn hảo khiến đây là một trong những game hay nhất mọi thời đại.',
    screenshots: [
      'images/game/God of War Ragnarök/985200962701e79f26fdc3af0c540926.jpg',
      'images/game/God of War Ragnarök/ab1251f194a3785d6f1bf747985a3eed.jpg',
      'images/game/God of War Ragnarök/c260b4794121efddaf57d19b5387a3d4.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'Intel Core i5-6600K', ram:'8 GB', gpu:'GTX 1060 6GB', storage:'190 GB SSD' },
      rec:  { os:'Windows 10/11', cpu:'AMD Ryzen 7 5800X', ram:'16 GB', gpu:'RTX 3080', storage:'190 GB NVMe SSD' },
    },
    features: ['Single-player', 'DualSense support', 'Cốt truyện Norse', 'Hệ thống chiến đấu đỉnh cao'],
    awards: ['Game of the Year 2022 – multiple awards', 'Best Narrative 2022'],
    playtime: '~25 giờ (main) / ~60 giờ (100%)', rating: 5, reviewCount: 189200,
  },
  105: {
    developer: 'Avalanche Software', publisher: 'Warner Bros. Games',
    releaseDate: '10/02/2023', platform: ['PC', 'PS5', 'Xbox Series X'],
    languages: ['Tiếng Anh', 'Tiếng Pháp', 'Tiếng Đức'],
    tags: ['RPG', 'Action', 'Magic', 'Open World', 'Fantasy'],
    description: 'Hogwarts Legacy đưa bạn vào thế giới pháp thuật Harry Potter vào thế kỷ 19. Khám phá trường Hogwarts huyền bí, học ma thuật, tham gia các nhiệm vụ kỳ thú và quyết định số phận của thế giới phù thủy trong bàn tay bạn.',
    screenshots: [
      'images/game/Hogwarts Legacy/222a2f5a06d01a29437b606a2d446e9a.jpg',
      'images/game/Hogwarts Legacy/2fc1f631042fd7e10239697ace7e7e64.jpg',
      'images/game/Hogwarts Legacy/4817763fde82de4b58429b36643c360b.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'Intel Core i5-8600K', ram:'16 GB', gpu:'GTX 1080 Ti', storage:'85 GB SSD' },
      rec:  { os:'Windows 10/11', cpu:'Intel Core i7-8700K', ram:'16 GB', gpu:'RTX 2080 Ti', storage:'85 GB NVMe SSD' },
    },
    features: ['Single-player', 'Khám phá Hogwarts', 'Tùy chỉnh nhân vật', 'Hệ thống phép thuật phong phú'],
    awards: ['Best RPG – D.I.C.E Awards 2024'],
    playtime: '~40 giờ (main) / ~70 giờ (100%)', rating: 4, reviewCount: 98700,
  },
  106: {
    developer: 'Valve Corporation', publisher: 'Valve Corporation',
    releaseDate: '27/09/2023', platform: ['PC'],
    languages: ['Tiếng Việt', 'Tiếng Anh', '+25 ngôn ngữ'],
    tags: ['FPS', 'Tactical', 'Multiplayer', 'Competitive', 'Free to Play'],
    description: 'Counter-Strike 2 là phiên bản mới nhất của tựa game FPS huyền thoại. Được xây dựng lại hoàn toàn trên nền tảng Source 2 với đồ họa nâng cấp, hiệu ứng khói mới và gameplay cải tiến. Hoàn toàn miễn phí!',
    screenshots: [
      'images/game/Counter-Strike 2/79dc6de9b006a367c8da37723548f88a.jpg',
      'images/game/Counter-Strike 2/e76b870beb14d7d159bcbb458c9f79d6.jpg',
      'images/game/Counter-Strike 2/f0f2b19cefb7e69f7ca293319b73577a.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10', cpu:'Intel Core i5 (4 lõi)', ram:'8 GB', gpu:'GTX 970 / RX 480', storage:'85 GB SSD' },
      rec:  { os:'Windows 10/11', cpu:'Intel Core i7 / Ryzen 7', ram:'16 GB', gpu:'RTX 3070', storage:'85 GB NVMe SSD' },
    },
    features: ['Free to Play', 'Competitive Mode', 'Workshop Maps', 'Prime Status', 'Matchmaking'],
    awards: ['Esports Game of the Year (nhiều năm)'],
    playtime: 'Không giới hạn (Competitive)', rating: 4, reviewCount: 1240000,
  },
  107: {
    developer: 'Bethesda Game Studios', publisher: 'Bethesda Softworks',
    releaseDate: '06/09/2023', platform: ['PC', 'Xbox Series X'],
    languages: ['Tiếng Anh', 'Tiếng Pháp', 'Tiếng Đức', 'Tiếng Nhật'],
    tags: ['RPG', 'Space', 'Open World', 'Sci-Fi', 'Adventure'],
    description: 'Starfield là tựa game nhập vai vũ trụ đầu tiên của Bethesda sau 25 năm. Khám phá hơn 1.000 hành tinh, xây dựng tàu vũ trụ, và tìm kiếm nguồn gốc vũ trụ trong thế giới Settled Systems đầy bí ẩn.',
    screenshots: [
      'images/game/Starfield/2534575cbfe2ac2a00a024ed945a538f.jpg',
      'images/game/Starfield/6cfbd837303c22b5624f8d74e6a39635.jpg',
      'images/game/Starfield/d67df0c2bc07d1b4e4be017db60fe00d.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10/11', cpu:'AMD Ryzen 5 2600X', ram:'16 GB', gpu:'AMD RX 5700', storage:'125 GB NVMe SSD' },
      rec:  { os:'Windows 10/11', cpu:'AMD Ryzen 5 3600X', ram:'16 GB', gpu:'AMD RX 6800 XT', storage:'125 GB NVMe SSD' },
    },
    features: ['Single-player', 'Xây dựng tàu vũ trụ', '1000+ hành tinh', 'Tùy chỉnh nhân vật sâu'],
    awards: ['Most Anticipated Game 2023 – multiple outlets'],
    playtime: '~40 giờ (main) / ~200+ giờ (khám phá)', rating: 3.5, reviewCount: 75400,
  },
  108: {
    developer: 'Larian Studios', publisher: 'Larian Studios',
    releaseDate: '03/08/2023', platform: ['PC', 'PS5', 'Xbox Series X'],
    languages: ['Tiếng Anh', 'Tiếng Pháp', 'Tiếng Đức'],
    tags: ['RPG', 'Turn-Based', 'D&D', 'Strategy', 'Co-op'],
    description: "Baldur's Gate 3 là tuyệt tác RPG lượt turn-based dựa trên bộ quy tắc D&D 5th Edition. Với hơn 174 giờ nội dung, 12 lớp nhân vật và hệ thống lựa chọn cực kỳ phong phú, đây là một trong những RPG vĩ đại nhất từ trước đến nay.",
    screenshots: [
      'images/game/Baldur\'s Gate 3/149a036f7a9f73b6fa2ef7e393d12791.jpg',
      'images/game/Baldur\'s Gate 3/506d0f239a5c4e4d08b12819f0e50253.jpg',
      'images/game/Baldur\'s Gate 3/81ce3b8b04a750557ffd11ab0ec5f11f.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'Intel Core i7-8700K', ram:'16 GB', gpu:'GTX 1060 6GB', storage:'150 GB SSD' },
      rec:  { os:'Windows 10/11', cpu:'AMD Ryzen 7 5800X', ram:'16 GB', gpu:'RTX 2080 Super', storage:'150 GB NVMe SSD' },
    },
    features: ['Single-player', 'Co-op 4 người', 'D&D 5e Rules', 'Hệ thống lựa chọn sâu', 'Mod support'],
    awards: ['Game of the Year 2023 – The Game Awards', 'Steam Award 2023'],
    playtime: '~100 giờ (main) / ~174 giờ (full)', rating: 5, reviewCount: 402000,
  },
  109: {
    developer: 'Remedy Entertainment', publisher: 'Epic Games Publishing',
    releaseDate: '17/10/2023', platform: ['PC', 'PS5', 'Xbox Series X'],
    languages: ['Tiếng Anh', 'Tiếng Phần Lan'],
    tags: ['Horror', 'Adventure', 'Psychological', 'Action', 'Survival'],
    description: 'Alan Wake 2 là tuyệt phẩm kinh dị tâm lý của Remedy. Lần này, cả Alan Wake và đặc vụ Saga Anderson cùng chiến đấu chống lại bóng tối. Đồ họa đỉnh cao, gameplay sáng tạo và cốt truyện siêu thực đầy mê hoặc.',
    screenshots: [
      'images/game/Alan Wake 2/48282de3ed929493741df39433a4f20a.jpg',
      'images/game/Alan Wake 2/9c5e84366b4ffe644dea40479013ab44.jpg',
      'images/game/Alan Wake 2/eebc297ba5539747dfdd83c2b5c8ecb4.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'AMD Ryzen 5 3600', ram:'16 GB', gpu:'RTX 2060', storage:'90 GB NVMe SSD' },
      rec:  { os:'Windows 10/11', cpu:'AMD Ryzen 7 3700X', ram:'16 GB', gpu:'RTX 3080', storage:'90 GB NVMe SSD' },
    },
    features: ['Single-player', 'Ray Tracing', 'Photorealistic graphics', 'Dual protagonist'],
    awards: ['Best Art Direction 2023', 'IGN Best Horror Game 2023'],
    playtime: '~15 giờ (main)', rating: 4.5, reviewCount: 43200,
  },
  110: {
    developer: 'Ubisoft Bordeaux', publisher: 'Ubisoft',
    releaseDate: '05/10/2023', platform: ['PC', 'PS5', 'PS4', 'Xbox'],
    languages: ['Tiếng Anh', 'Tiếng Việt (phụ đề)', 'Tiếng Ả Rập'],
    tags: ['Action', 'Adventure', 'Stealth', 'Open World', 'Historical'],
    description: "Assassin's Creed Mirage đưa Basim đến Vùng Baghdad vàng son thế kỷ 9. Quay về nguồn cội với gameplay stealth thuần túy, parkour đỉnh cao và câu chuyện về nguồn gốc của Hội Sát Thủ.",
    screenshots: [
      'images/game/Assassin\'s Creed Mirage/2ecf29b1af52cc8b82c3c761cf0ec63a.jpg',
      'images/game/Assassin\'s Creed Mirage/a5d22d58b2905ad2b40fe01a8740ca4b.jpg',
      'images/game/Assassin\'s Creed Mirage/fa403c7b85d76de733ce87f03caffd3b.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'AMD Ryzen 5 1600', ram:'8 GB', gpu:'RX 570', storage:'40 GB SSD' },
      rec:  { os:'Windows 10/11', cpu:'AMD Ryzen 5 3600', ram:'16 GB', gpu:'RX 5700 XT', storage:'40 GB NVMe SSD' },
    },
    features: ['Single-player', 'Stealth gameplay', 'Baghdad mở rộng', 'Eagle vision'],
    awards: ['Best Stealth Game 2023 – several outlets'],
    playtime: '~20 giờ (main)', rating: 4, reviewCount: 61800,
  },
  111: {
    developer: 'CD Projekt Red', publisher: 'CD Projekt',
    releaseDate: '19/05/2015', platform: ['PC', 'PS4', 'Xbox One', 'Nintendo Switch'],
    languages: ['Tiếng Việt', 'Tiếng Anh', '+15 ngôn ngữ'],
    tags: ['RPG', 'Adventure', 'Open World', 'Fantasy', 'Story Rich'],
    description: 'The Witcher 3: Wild Hunt là tượng đài RPG thế giới mở với cốt truyện đỉnh cao về Geralt of Rivia – thợ săn quái vật đi tìm con gái nuôi. Với 2 DLC khổng lồ và thế giới sống động nhất từng được tạo ra, đây vẫn là chuẩn mực của thể loại.',
    screenshots: [
      'images/game/The Witcher 3/1.jpg',
      'images/game/The Witcher 3/2.jpg',
      'images/game/The Witcher 3/3.jpg',
    ],
    requirements: {
      min:  { os:'Windows 7 (64-bit)', cpu:'Intel Core i5-2500K', ram:'6 GB', gpu:'GTX 660', storage:'50 GB SSD' },
      rec:  { os:'Windows 10', cpu:'Intel Core i7-3770', ram:'8 GB', gpu:'GTX 770', storage:'50 GB NVMe SSD' },
    },
    features: ['Single-player', '2 DLC lớn: Hearts of Stone & Blood and Wine', 'Mod support', '200+ giờ nội dung'],
    awards: ['Game of the Year 2015 – hơn 200 giải thưởng'],
    playtime: '~50 giờ (main) / ~200+ giờ (full)', rating: 5, reviewCount: 524000,
  },
  112: {
    developer: 'id Software', publisher: 'Bethesda Softworks',
    releaseDate: '20/03/2020', platform: ['PC', 'PS4', 'Xbox One', 'Nintendo Switch'],
    languages: ['Tiếng Anh', 'Tiếng Pháp', 'Tiếng Đức'],
    tags: ['FPS', 'Action', 'Shooter', 'Brutal', 'Fast-paced'],
    description: 'DOOM Eternal là đỉnh cao của thể loại FPS với tốc độ chiến đấu điên cuồng, âm nhạc heavy metal khuấy đảo và gameplay masterpiece. Tiêu diệt quỷ dữ theo cách "rip and tear until it is done".',
    screenshots: [
      'images/game/Doom Eternal/1020e677c904b93a7fddf5aa8adee792.jpg',
      'images/game/Doom Eternal/4072509135ba1ebc3bc28b7f643dea41.jpg',
      'images/game/Doom Eternal/aa1cf10347aba49cf92373e7338a3476.jpg',
    ],
    requirements: {
      min:  { os:'Windows 7/10', cpu:'Intel Core i5-8600K', ram:'8 GB', gpu:'GTX 970 4GB', storage:'50 GB SSD' },
      rec:  { os:'Windows 10', cpu:'Intel Core i9-9900K', ram:'8 GB', gpu:'RTX 2080', storage:'50 GB NVMe SSD' },
    },
    features: ['Single-player', 'Multiplayer Battlemode', 'Tốc độ chiến đấu cực cao', 'OST heavy metal đỉnh cao'],
    awards: ['Best Action Game 2020 – The Game Awards'],
    playtime: '~13 giờ (main)', rating: 4.5, reviewCount: 156000,
  },
  113: {
    developer: 'Creative Assembly', publisher: 'SEGA',
    releaseDate: '17/02/2022', platform: ['PC'],
    languages: ['Tiếng Anh', 'Tiếng Pháp', 'Tiếng Đức'],
    tags: ['Strategy', 'Turn-Based', 'Warhammer', 'Fantasy', '4X'],
    description: 'Total War: Warhammer III là chương kết của bộ ba vĩ đại. Chỉ huy các thế lực hùng mạnh trong vương quốc Warhammer Fantasy – từ đội quân của Chaos đến những con rồng của Cathay. Chiến thuật sâu sắc, quy mô khổng lồ.',
    screenshots: [
      'images/game/Total War Warhammer 3/1cb6e7e57fa20036630e6d01b1b89014.jpg',
      'images/game/Total War Warhammer 3/a9615fc266d007c470c12b5fc657b3ff.jpg',
      'images/game/Total War Warhammer 3/f5907b0833d73cf57a1f75abf76ca573.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'Intel Core i5-6600K', ram:'8 GB', gpu:'GTX 970 4GB', storage:'120 GB HDD' },
      rec:  { os:'Windows 10/11', cpu:'Intel Core i7-8700K', ram:'16 GB', gpu:'RTX 2080', storage:'120 GB SSD' },
    },
    features: ['Single-player', 'Multiplayer', '8 phe phái lớn', 'Immortal Empires campaign'],
    awards: ['Best Strategy Game 2022 nominees'],
    playtime: '~60 giờ (campaign)', rating: 4, reviewCount: 89000,
  },
  114: {
    developer: 'EA Sports', publisher: 'Electronic Arts',
    releaseDate: '29/09/2023', platform: ['PC', 'PS5', 'PS4', 'Xbox'],
    languages: ['Tiếng Anh', 'Tiếng Pháp', 'Tiếng Tây Ban Nha', '+12'],
    tags: ['Sport', 'Football', 'Multiplayer', 'Career Mode', 'Ultimate Team'],
    description: 'EA SPORTS FC 24 mang đến trải nghiệm bóng đá chân thực nhất với công nghệ HyperMotionV, hơn 19.000 cầu thủ được cấp phép và các giải đấu lớn trên toàn thế giới. Chế độ Ultimate Team đầy phần thưởng.',
    screenshots: [
      'images/game/FIFA 24/955cce7fb8d1ade707d08a96d258eef2.jpg',
      'images/game/FIFA 24/a95dbef9f22dc7889be14683d28781b1.jpg',
      'images/game/FIFA 24/bbfc168619489322c82dec4ab2681324.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'Intel Core i5-6600K', ram:'8 GB', gpu:'GTX 1050 Ti', storage:'100 GB SSD' },
      rec:  { os:'Windows 10/11', cpu:'Intel Core i7-6700', ram:'16 GB', gpu:'RTX 2070', storage:'100 GB NVMe SSD' },
    },
    features: ['Ultimate Team', 'Career Mode', 'VOLTA Football', 'Pro Clubs', '100+ giải đấu'],
    awards: ['Best Sports Game nominees 2023'],
    playtime: 'Không giới hạn', rating: 3.5, reviewCount: 67500,
  },
  115: {
    developer: 'Capcom', publisher: 'Capcom',
    releaseDate: '24/03/2023', platform: ['PC', 'PS5', 'PS4', 'Xbox'],
    languages: ['Tiếng Anh', 'Tiếng Nhật', 'Tiếng Pháp', 'Tiếng Tây Ban Nha'],
    tags: ['Horror', 'Action', 'Survival', 'Shooter', 'Remake'],
    description: 'Resident Evil 4 Remake là bản làm mới hoàn toàn của kiệt tác 2005 với đồ họa RE Engine đỉnh cao, gameplay cải tiến hiện đại và nội dung mới phong phú. Leon S. Kennedy vẫn phong độ như thuở nào.',
    screenshots: [
      'images/game/Resident Evil 4 Remake/d2705645a53ae52ea939e07355f1d6d8.jpg',
      'images/game/Resident Evil 4 Remake/e35253fc315b76979c89ac3482bd55e4.jpg',
      'images/game/Resident Evil 4 Remake/e9249dea6e4d6a4b4c623cf043050f24.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10 (64-bit)', cpu:'AMD Ryzen 5 3600', ram:'8 GB', gpu:'RX 5700', storage:'60 GB NVMe SSD' },
      rec:  { os:'Windows 10/11', cpu:'AMD Ryzen 5 3600', ram:'16 GB', gpu:'RX 6700 XT', storage:'60 GB NVMe SSD' },
    },
    features: ['Single-player', 'Mercenaries Mode', 'Separate Ways DLC', 'Ray Tracing support'],
    awards: ['Best Remake – The Game Awards 2023', 'BAFTA Best Game 2024'],
    playtime: '~15 giờ (main)', rating: 5, reviewCount: 124800,
  },
  116: {
    developer: 'Kojima Productions', publisher: 'Sony Interactive',
    releaseDate: '2025 (dự kiến)', platform: ['PC', 'PS5'],
    languages: ['Tiếng Anh', 'Tiếng Nhật'],
    tags: ['Adventure', 'Action', 'Post-Apocalyptic', 'Hideo Kojima'],
    description: 'Death Stranding 2: On the Beach là siêu phẩm tiếp theo từ thiên tài Hideo Kojima. Sam Bridges trở lại với nhiệm vụ kết nối thế giới bị chia cắt, với đồ họa đột phá và câu chuyện bí ẩn sâu sắc hơn bao giờ hết.',
    screenshots: [
      'images/game/Death Stranding 2/3cbd31dae23e20091693653dbb02270e.jpg',
      'images/game/Death Stranding 2/abd2d89f1d2d9dd63ac07cf0bdcaefc2.jpg',
      'images/game/Death Stranding 2/d5ba0f0fc7e36334875c3b73963320a7.jpg',
    ],
    requirements: {
      min:  { os:'Windows 10/11', cpu:'Intel Core i7-8700', ram:'16 GB', gpu:'RTX 2080', storage:'100 GB NVMe SSD' },
      rec:  { os:'Windows 11', cpu:'Intel Core i9-12900K', ram:'32 GB', gpu:'RTX 4080', storage:'100 GB NVMe SSD' },
    },
    features: ['Single-player', 'Asynchronous online', 'Hideo Kojima universe', 'Đồ họa tiên tiến'],
    awards: ['Most Anticipated 2025'],
    playtime: 'Chưa xác định', rating: 4, reviewCount: 0,
  },

  // ── gamesData (id 1–10, dùng cho khuyenmai & index) ──
  1:  { developer:'CD Projekt Red', publisher:'CD Projekt', releaseDate:'10/12/2020', platform:['PC','PS5'], languages:['Tiếng Anh','Tiếng Việt (phụ đề)'], tags:['RPG','Open World','Cyberpunk'], description:'Cyberpunk 2077 – trải nghiệm thế giới mở nổi tiếng nhất của Night City. Phiên bản 2.0 đã cải thiện hoàn toàn với phantom liberty DLC đỉnh cao.', screenshots:['images/Cyberpunk 2077_1.jpg','images/Cyberpunk 2077_2.jpg','images/Cyberpunk 2077_3.jpg'], requirements:{ min:{os:'Windows 10',cpu:'Intel Core i7-6700K',ram:'12 GB',gpu:'GTX 1060 6GB',storage:'70 GB SSD'}, rec:{os:'Windows 10/11',cpu:'Intel Core i7-12700K',ram:'16 GB',gpu:'RTX 3080',storage:'70 GB NVMe SSD'} }, features:['Single-player','Open World','Phantom Liberty DLC'], awards:['Game of the Year nominee 2020'], playtime:'~80 giờ', rating:4.5, reviewCount:128540 },
  2:  { developer:'FromSoftware', publisher:'Bandai Namco', releaseDate:'25/02/2022', platform:['PC','PS5','Xbox'], languages:['Tiếng Anh','Tiếng Nhật'], tags:['Action RPG','Souls-like','Fantasy'], description:'Elden Ring – kiệt tác FromSoftware kết hợp George R.R. Martin. Chinh phục Lands Between với 1000+ giờ nội dung.', screenshots:['images/Elden Ring_1.jpg','images/Elden Ring_2.jpg','images/Elden Ring_3.jpg'], requirements:{ min:{os:'Windows 10/11',cpu:'Intel Core i5-8600K',ram:'12 GB',gpu:'GTX 1070 8GB',storage:'60 GB SSD'}, rec:{os:'Windows 10/11',cpu:'Intel Core i7-8700K',ram:'16 GB',gpu:'RTX 2080',storage:'60 GB NVMe SSD'} }, features:['Single-player','Co-op','PvP','DLC Shadow of the Erdtree'], awards:['GOTY 2022'], playtime:'~60 giờ', rating:5, reviewCount:245100 },
  3:  { developer:'Rockstar Games', publisher:'Rockstar Games', releaseDate:'05/12/2019', platform:['PC','PS4','Xbox One'], languages:['Tiếng Anh'], tags:['Adventure','Western','Open World'], description:'Red Dead Redemption 2 – một trong những trải nghiệm kể chuyện vĩ đại nhất lịch sử game.', screenshots:['images/Red Dead Redemption_1.jpg','images/Red Dead Redemption_2.jpg','images/Red Dead Redemption_3.jpg'], requirements:{ min:{os:'Windows 10',cpu:'Intel Core i7-4770K',ram:'12 GB',gpu:'GTX 1060 6GB',storage:'150 GB SSD'}, rec:{os:'Windows 10',cpu:'Intel Core i7-8700K',ram:'16 GB',gpu:'RTX 2080',storage:'150 GB NVMe SSD'} }, features:['Single-player','Online Multiplayer','Story rich'], awards:['BAFTA GOTY 2019'], playtime:'~50 giờ', rating:5, reviewCount:312000 },
  4:  { developer:'Santa Monica Studio', publisher:'Sony', releaseDate:'09/11/2022', platform:['PC','PS4','PS5'], languages:['Tiếng Anh','Tiếng Việt (phụ đề)'], tags:['Action','Adventure','Norse Mythology'], description:"God of War: Ragnarök – đỉnh cao của series God of War với Kratos và Atreus đối đầu Ragnarök.", screenshots:['images/game/God of War Ragnarök/985200962701e79f26fdc3af0c540926.jpg','images/game/God of War Ragnarök/ab1251f194a3785d6f1bf747985a3eed.jpg','images/game/God of War Ragnarök/c260b4794121efddaf57d19b5387a3d4.jpg'], requirements:{ min:{os:'Windows 10 (64-bit)',cpu:'Intel Core i5-6600K',ram:'8 GB',gpu:'GTX 1060 6GB',storage:'190 GB SSD'}, rec:{os:'Windows 10/11',cpu:'AMD Ryzen 7 5800X',ram:'16 GB',gpu:'RTX 3080',storage:'190 GB NVMe SSD'} }, features:['Single-player','Norse mythology','DualSense support'], awards:['GOTY 2022'], playtime:'~25 giờ', rating:5, reviewCount:189200 },
  5:  { developer:'Avalanche Software', publisher:'Warner Bros.', releaseDate:'10/02/2023', platform:['PC','PS5','Xbox Series X'], languages:['Tiếng Anh','Tiếng Pháp'], tags:['RPG','Magic','Harry Potter'], description:'Hogwarts Legacy – sống trọn ước mơ pháp thuật trong trường Hogwarts thế kỷ 19 với hệ thống phép màu phong phú.', screenshots:['images/game/Hogwarts Legacy/222a2f5a06d01a29437b606a2d446e9a.jpg','images/game/Hogwarts Legacy/2fc1f631042fd7e10239697ace7e7e64.jpg','images/game/Hogwarts Legacy/4817763fde82de4b58429b36643c360b.jpg'], requirements:{ min:{os:'Windows 10 (64-bit)',cpu:'Intel Core i5-8600K',ram:'16 GB',gpu:'GTX 1080 Ti',storage:'85 GB SSD'}, rec:{os:'Windows 10/11',cpu:'Intel Core i7-8700K',ram:'16 GB',gpu:'RTX 2080 Ti',storage:'85 GB NVMe SSD'} }, features:['Single-player','Hogwarts exploration','Magic system'], awards:['Best RPG 2024 – D.I.C.E'], playtime:'~40 giờ', rating:4, reviewCount:98700 },
  6:  { developer:'Valve Corporation', publisher:'Valve', releaseDate:'27/09/2023', platform:['PC'], languages:['Tiếng Việt','Tiếng Anh'], tags:['FPS','Tactical','Competitive'], description:'Counter-Strike 2 – huyền thoại FPS tái sinh trên Source 2. Miễn phí cho tất cả mọi người.', screenshots:['images/game/Counter-Strike 2/79dc6de9b006a367c8da37723548f88a.jpg','images/game/Counter-Strike 2/e76b870beb14d7d159bcbb458c9f79d6.jpg','images/game/Counter-Strike 2/f0f2b19cefb7e69f7ca293319b73577a.jpg'], requirements:{ min:{os:'Windows 10',cpu:'Intel Core i5 (4 lõi)',ram:'8 GB',gpu:'GTX 970',storage:'85 GB SSD'}, rec:{os:'Windows 10/11',cpu:'Intel Core i7',ram:'16 GB',gpu:'RTX 3070',storage:'85 GB NVMe SSD'} }, features:['Free to Play','Competitive','Workshop'], awards:['Esports GOTY nhiều năm'], playtime:'Không giới hạn', rating:4, reviewCount:1240000 },
  7:  { developer:'Bethesda', publisher:'Bethesda', releaseDate:'06/09/2023', platform:['PC','Xbox Series X'], languages:['Tiếng Anh'], tags:['RPG','Space','Sci-Fi'], description:'Starfield – phiêu lưu vũ trụ của Bethesda với hơn 1000 hành tinh để khám phá.', screenshots:['images/game/Starfield/2534575cbfe2ac2a00a024ed945a538f.jpg','images/game/Starfield/6cfbd837303c22b5624f8d74e6a39635.jpg','images/game/Starfield/d67df0c2bc07d1b4e4be017db60fe00d.jpg'], requirements:{ min:{os:'Windows 10/11',cpu:'AMD Ryzen 5 2600X',ram:'16 GB',gpu:'AMD RX 5700',storage:'125 GB NVMe SSD'}, rec:{os:'Windows 10/11',cpu:'AMD Ryzen 5 3600X',ram:'16 GB',gpu:'AMD RX 6800 XT',storage:'125 GB NVMe SSD'} }, features:['Single-player','1000+ planets','Ship building'], awards:['Most Anticipated 2023'], playtime:'~40 giờ', rating:3.5, reviewCount:75400 },
  8:  { developer:'Larian Studios', publisher:'Larian Studios', releaseDate:'03/08/2023', platform:['PC','PS5','Xbox Series X'], languages:['Tiếng Anh'], tags:['RPG','Turn-Based','D&D'], description:"Baldur's Gate 3 – kiệt tác RPG dựa trên D&D 5e. Hơn 174 giờ nội dung và hệ thống lựa chọn phong phú.", screenshots:['images/game/Baldur\'s Gate 3/149a036f7a9f73b6fa2ef7e393d12791.jpg','images/game/Baldur\'s Gate 3/506d0f239a5c4e4d08b12819f0e50253.jpg','images/game/Baldur\'s Gate 3/81ce3b8b04a750557ffd11ab0ec5f11f.jpg'], requirements:{ min:{os:'Windows 10 (64-bit)',cpu:'Intel Core i7-8700K',ram:'16 GB',gpu:'GTX 1060 6GB',storage:'150 GB SSD'}, rec:{os:'Windows 10/11',cpu:'AMD Ryzen 7 5800X',ram:'16 GB',gpu:'RTX 2080 Super',storage:'150 GB NVMe SSD'} }, features:['Single-player','Co-op','D&D rules'], awards:['GOTY 2023'], playtime:'~100 giờ', rating:5, reviewCount:402000 },
  9:  { developer:'Remedy Entertainment', publisher:'Epic Games', releaseDate:'17/10/2023', platform:['PC','PS5','Xbox Series X'], languages:['Tiếng Anh'], tags:['Horror','Adventure','Psychological'], description:'Alan Wake 2 – tuyệt phẩm kinh dị tâm lý với đồ họa đỉnh cao nhất 2023.', screenshots:['images/game/Alan Wake 2/48282de3ed929493741df39433a4f20a.jpg','images/game/Alan Wake 2/9c5e84366b4ffe644dea40479013ab44.jpg','images/game/Alan Wake 2/eebc297ba5539747dfdd83c2b5c8ecb4.jpg'], requirements:{ min:{os:'Windows 10 (64-bit)',cpu:'AMD Ryzen 5 3600',ram:'16 GB',gpu:'RTX 2060',storage:'90 GB NVMe SSD'}, rec:{os:'Windows 10/11',cpu:'AMD Ryzen 7 3700X',ram:'16 GB',gpu:'RTX 3080',storage:'90 GB NVMe SSD'} }, features:['Single-player','Ray Tracing','Dual protagonist'], awards:['Best Art Direction 2023'], playtime:'~15 giờ', rating:4.5, reviewCount:43200 },
  10: { developer:"Ubisoft", publisher:'Ubisoft', releaseDate:'05/10/2023', platform:['PC','PS5','PS4','Xbox'], languages:['Tiếng Anh','Tiếng Việt (phụ đề)'], tags:['Action','Stealth','Historical'], description:"Assassin's Creed Mirage – trở về nguồn cội Hội Sát Thủ với Baghdad thế kỷ 9 tuyệt đẹp.", screenshots:['images/game/Assassin\'s Creed Mirage/2ecf29b1af52cc8b82c3c761cf0ec63a.jpg','images/game/Assassin\'s Creed Mirage/a5d22d58b2905ad2b40fe01a8740ca4b.jpg','images/game/Assassin\'s Creed Mirage/fa403c7b85d76de733ce87f03caffd3b.jpg'], requirements:{ min:{os:'Windows 10 (64-bit)',cpu:'AMD Ryzen 5 1600',ram:'8 GB',gpu:'RX 570',storage:'40 GB SSD'}, rec:{os:'Windows 10/11',cpu:'AMD Ryzen 5 3600',ram:'16 GB',gpu:'RX 5700 XT',storage:'40 GB NVMe SSD'} }, features:['Single-player','Stealth','Parkour'], awards:['Best Stealth 2023'], playtime:'~20 giờ', rating:4, reviewCount:61800 },
};

/* ──────────────────────────────────────────────
   HÀM CHÍNH: Mở popup chi tiết game
────────────────────────────────────────────── */
function openGameDetail(gameId, gameObj) {
  window.location.href = `gamedetail.html?id=${gameId}`;
}

/* ──────────────────────────────────────────────
   Tìm game trong các nguồn dữ liệu
────────────────────────────────────────────── */
function findGameById(id) {
  const allData = [
    ...(typeof allGamesData !== 'undefined' ? allGamesData : []),
    ...(typeof gamesData    !== 'undefined' ? gamesData    : []),
  ];
  return allData.find(g => String(g.id) === String(id)) || null;
}

/* ──────────────────────────────────────────────
   Tạo DOM Overlay (chỉ 1 lần)
────────────────────────────────────────────── */
function injectPopupDOM() {
  const el = document.createElement('div');
  el.id = 'gdp-overlay';
  el.className = 'gdp-overlay';
  el.innerHTML = `<div class="gdp-popup" id="gdp-popup" role="dialog" aria-modal="true"></div>`;
  document.body.appendChild(el);

  // Đóng khi click vào overlay
  el.addEventListener('click', (e) => {
    if (e.target === el) closeGameDetail();
  });

  // Đóng khi nhấn Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeGameDetail();
  });
}

/* ──────────────────────────────────────────────
   Đóng popup
────────────────────────────────────────────── */
function closeGameDetail() {
  const overlay = document.getElementById('gdp-overlay');
  if (!overlay) return;
  overlay.classList.remove('gdp-open');
  document.body.style.overflow = '';
}

/* ──────────────────────────────────────────────
   Build HTML nội dung popup
────────────────────────────────────────────── */
function buildPopupHTML(base, detail, { isFree, hasDisc, finalPrice, screenshots, tags, features, awards, req }) {
  const fmt = n => (n || 0).toLocaleString('vi-VN') + 'đ';
  const ratingVal = detail.rating || base.rating || 4;
  const reviewCount = (detail.reviewCount || 0).toLocaleString('vi-VN');

  // Get suggestions (excluding the current game)
  let suggestionsHTML = '';
  if (typeof gamesData !== 'undefined') {
    const related = gamesData
      .filter(g => String(g.id) !== String(base.id))
      .slice(0, 3);
      
    suggestionsHTML = related.map(g => {
      const gIsFree = g.price === 0 && g.sale === 0;
      const gHasDisc = g.disc > 0;
      const displayPrice = gIsFree 
        ? 'Miễn phí' 
        : gHasDisc 
          ? `<span style="text-decoration:line-through; font-size:0.75rem; color:var(--text-muted); margin-right:5px;">${g.price.toLocaleString('vi-VN')}đ</span><span style="color:#ff4d6d;">${g.sale.toLocaleString('vi-VN')}đ</span>` 
          : `${g.price.toLocaleString('vi-VN')}đ`;
          
      return `
        <div class="gdp-suggest-card" onclick="openGameDetail(${g.id})" style="flex: 1; min-width: 140px; background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 8px; padding: 10px; cursor: pointer; transition: all 0.3s; display: flex; flex-direction: column; gap: 8px;" onmouseover="this.style.borderColor='var(--neon-blue)'; this.style.transform='translateY(-2px)'" onmouseout="this.style.borderColor='rgba(255, 255, 255, 0.05)'; this.style.transform='translateY(0)'">
          <div style="width: 100%; height: 110px; border-radius: 6px; overflow: hidden;">
            <img src="${g.img}" style="width: 100%; height: 100%; object-fit: cover;" />
          </div>
          <div style="text-align: left;">
            <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 500;">${g.genre}</div>
            <div style="font-size: 0.78rem; color: #fff; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 2px;" title="${g.name}">${g.name}</div>
            <div style="font-size: 0.78rem; font-weight: bold; margin-top: 4px;">
              ${displayPrice}
              ${gHasDisc ? `<span style="font-size:0.65rem; background:rgba(255,77,109,0.1); color:#ff4d6d; padding:1px 4px; border-radius:3px; margin-left:4px;">-${g.disc}%</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Stars HTML
  function stars(r) {
    let s = '';
    for (let i = 1; i <= 5; i++) {
      if (r >= i) s += '<i class="fas fa-star"></i>';
      else if (r >= i - 0.5) s += '<i class="fas fa-star-half-alt"></i>';
      else s += '<i class="far fa-star"></i>';
    }
    return s;
  }

  // Lấy các đánh giá từ LocalStorage cho game này
  let allReviews = JSON.parse(localStorage.getItem('umia_reviews_data'));
  if (!allReviews || allReviews.length < 5) {
    allReviews = [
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
    localStorage.setItem('umia_reviews_data', JSON.stringify(allReviews));
  }

  const gameReviews = allReviews.filter(r => r.game.toLowerCase() === base.name.toLowerCase() && r.status === 'Hiển thị');
  let displayReviews = [...gameReviews];
  if (displayReviews.length === 0) {
    displayReviews.push({
      id: 'default',
      game: base.name,
      user: 'Anh Tuấn',
      rating: 5,
      comment: `Game quá tuyệt vời! Lối chơi cực kỳ cuốn hút, đồ họa đỉnh cao rất đáng để trải nghiệm.`,
      date: 'Gần đây',
      status: 'Hiển thị'
    });
  }

  const reviewsHTML = displayReviews.map(r => {
    const initials = (r.user || 'U').split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    const grad = r.rating >= 5 
      ? 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)' 
      : 'linear-gradient(135deg, #b624ff 0%, #ff4d6d 100%)';
      
    return `
      <div class="gdp-review-card p-3 rounded-3" style="background: rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.04); margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div style="width: 32px; height: 32px; border-radius: 50%; background: ${grad}; color: #000; font-weight: 700; font-size: 0.8rem; display: flex; align-items: center; justify-content: center;">${initials}</div>
            <div style="text-align: left;">
              <strong style="font-size: 0.82rem; color: #fff; display: block; line-height: 1.2;">${r.user}</strong>
              <span style="font-size: 0.7rem; color: var(--text-muted);">Đã chơi gần đây</span>
            </div>
          </div>
          <div style="text-align: right;">
            <div style="color: var(--gold); font-size: 0.75rem;">${stars(r.rating)}</div>
            <span style="font-size: 0.7rem; color: var(--text-muted);">${r.date}</span>
          </div>
        </div>
        <div style="font-size: 0.75rem; margin-bottom: 8px; display: inline-flex; align-items: center; gap: 4px; background: ${r.rating >= 4 ? 'rgba(0, 217, 126, 0.1)' : 'rgba(255, 77, 109, 0.1)'}; color: ${r.rating >= 4 ? '#00d97e' : '#ff4d6d'}; padding: 2px 8px; border-radius: 20px; font-weight: 700;">
          <i class="fas ${r.rating >= 4 ? 'fa-thumbs-up' : 'fa-thumbs-down'}"></i> ${r.rating >= 4 ? 'Khuyên dùng' : 'Không khuyên dùng'}
        </div>
        <p style="font-size: 0.82rem; color: var(--text-muted); line-height: 1.4; margin: 0; text-align: left;">${r.comment}</p>
      </div>
    `;
  }).join('');

  // Screenshots slider
  const slidesHTML = screenshots.map((src, i) =>
    `<div class="gdp-slide ${i === 0 ? 'gdp-slide-active' : ''}" data-index="${i}">
      <img src="${src}" alt="Screenshot ${i+1}" loading="lazy" />
    </div>`
  ).join('');

  const thumbsHTML = screenshots.map((src, i) =>
    `<button class="gdp-thumb ${i === 0 ? 'gdp-thumb-active' : ''}" data-index="${i}" style="background-image:url('${src}')"></button>`
  ).join('');

  // Platform icons
  const platformIcons = { 'PC':'fa-desktop', 'PS5':'fa-playstation', 'PS4':'fa-playstation', 'Xbox Series X':'fa-xbox', 'Xbox':'fa-xbox', 'Nintendo Switch':'fa-gamepad' };
  const platformHTML = (detail.platform || ['PC']).map(p =>
    `<span class="gdp-platform-tag"><i class="fab ${platformIcons[p] || 'fa-desktop'}"></i> ${p}</span>`
  ).join('');

  // Tags
  const tagsHTML = tags.map(t => `<span class="gdp-tag">${t}</span>`).join('');

  // Features
  const featuresHTML = features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('');

  // Awards
  const awardsHTML = awards.map(a => `<div class="gdp-award"><i class="fas fa-trophy"></i> ${a}</div>`).join('');

  // Requirements
  const reqBlock = (label, cls, data, isRec) => data ? `
    <div class="gdp-req-col ${cls} p-4" style="border-left: 4px solid ${isRec ? 'var(--neon-blue)' : 'rgba(255,255,255,0.15)'};">
      <div class="gdp-req-label mb-3 d-flex align-items-center justify-content-between">
        <span style="font-weight: 700; font-size: 0.88rem; color: ${isRec ? 'var(--neon-blue)' : '#fff'};">${label}</span>
        <i class="fas ${isRec ? 'fa-rocket text-info' : 'fa-cog text-muted'}"></i>
      </div>
      <ul class="list-unstyled p-0 m-0 d-flex flex-column gap-2" style="list-style: none;">
        <li class="py-2 d-flex align-items-center gap-3"><i class="fab fa-windows ${isRec ? 'text-info' : 'text-secondary'}" style="width: 16px; font-size: 1.1rem;"></i> <div><strong class="text-muted text-uppercase d-block" style="font-size: 0.65rem; letter-spacing: 0.5px;">Hệ điều hành</strong><span style="font-size: 0.85rem; color: #fff;">${data.os}</span></div></li>
        <li class="py-2 d-flex align-items-center gap-3"><i class="fas fa-microchip ${isRec ? 'text-info' : 'text-secondary'}" style="width: 16px; font-size: 1.1rem;"></i> <div><strong class="text-muted text-uppercase d-block" style="font-size: 0.65rem; letter-spacing: 0.5px;">Bộ vi xử lý</strong><span style="font-size: 0.85rem; color: #fff;">${data.cpu}</span></div></li>
        <li class="py-2 d-flex align-items-center gap-3"><i class="fas fa-memory ${isRec ? 'text-info' : 'text-secondary'}" style="width: 16px; font-size: 1.1rem;"></i> <div><strong class="text-muted text-uppercase d-block" style="font-size: 0.65rem; letter-spacing: 0.5px;">Bộ nhớ RAM</strong><span style="font-size: 0.85rem; color: #fff;">${data.ram}</span></div></li>
        <li class="py-2 d-flex align-items-center gap-3"><i class="fas fa-desktop ${isRec ? 'text-info' : 'text-secondary'}" style="width: 16px; font-size: 1.1rem;"></i> <div><strong class="text-muted text-uppercase d-block" style="font-size: 0.65rem; letter-spacing: 0.5px;">Card đồ họa</strong><span style="font-size: 0.85rem; color: #fff;">${data.gpu}</span></div></li>
        <li class="py-2 d-flex align-items-center gap-3"><i class="fas fa-hdd ${isRec ? 'text-info' : 'text-secondary'}" style="width: 16px; font-size: 1.1rem;"></i> <div><strong class="text-muted text-uppercase d-block" style="font-size: 0.65rem; letter-spacing: 0.5px;">Ổ lưu trữ</strong><span style="font-size: 0.85rem; color: #fff;">${data.storage}</span></div></li>
      </ul>
    </div>` : '';

  return `
    <!-- Close button -->
    <button class="gdp-close" onclick="closeGameDetail()" title="Đóng">
      <i class="fas fa-times"></i>
    </button>

    <!-- HERO: Screenshot slider -->
    <div class="gdp-hero" style="position: relative;">
      <!-- Ambient Glow background -->
      <div class="gdp-ambient-bg" id="gdp-ambient-bg" style="background-image:url('${screenshots[0]}')"></div>
      <div class="gdp-slider" id="gdp-slider">
        ${slidesHTML}
        <button class="gdp-slide-btn gdp-prev" id="gdp-prev"><i class="fas fa-chevron-left"></i></button>
        <button class="gdp-slide-btn gdp-next" id="gdp-next"><i class="fas fa-chevron-right"></i></button>
        <div class="gdp-slide-count" id="gdp-slide-count">1 / ${screenshots.length}</div>
      </div>
      <div class="gdp-thumbs" id="gdp-thumbs">${thumbsHTML}</div>
    </div>

    <!-- BODY -->
    <div class="gdp-body">
      <!-- Cột trái: Thông tin chính -->
      <div class="gdp-main">
        <!-- Header thông tin -->
        <div class="gdp-header-info">
          <div class="gdp-cover-mini">
            <img src="${screenshots[0]}" alt="${base.name}" />
            ${hasDisc ? `<div class="gdp-cover-disc">-${base.disc}%</div>` : ''}
          </div>
          <div class="gdp-title-block">
            <div class="gdp-genre-tag">${base.genre}</div>
            <h2 class="gdp-game-title">${base.name}</h2>
            <div class="gdp-meta-row">
              <span><i class="fas fa-code-branch"></i> ${detail.developer || 'N/A'}</span>
              <span><i class="fas fa-calendar-alt"></i> ${detail.releaseDate || 'N/A'}</span>
              <span><i class="fas fa-clock"></i> ${detail.playtime || 'N/A'}</span>
            </div>
            <div class="gdp-platforms">${platformHTML}</div>
            <div class="gdp-tags-row">${tagsHTML}</div>
          </div>
        </div>

        <!-- Tabs: Tổng quan / Cấu hình / Tính năng -->
        <div class="gdp-tabs">
          <button class="gdp-tab active" data-tab="overview"><i class="fas fa-info-circle"></i> Tổng quan</button>
          <button class="gdp-tab" data-tab="system"><i class="fas fa-desktop"></i> Cấu hình</button>
          <button class="gdp-tab" data-tab="features"><i class="fas fa-star"></i> Tính năng</button>
        </div>

        <!-- Tab: Tổng quan -->
        <div class="gdp-tab-content active" id="gdp-tab-overview">
          <p class="gdp-description">${detail.description || 'Đang cập nhật...'}</p>
          ${detail.languages ? `
          <div class="gdp-info-row">
            <i class="fas fa-language"></i>
            <span><strong>Ngôn ngữ hỗ trợ:</strong> ${(detail.languages || []).join(', ')}</span>
          </div>` : ''}
          ${awardsHTML ? `
          <div class="gdp-awards">
            <div class="gdp-section-label"><i class="fas fa-award"></i> Giải thưởng</div>
            ${awardsHTML}
          </div>` : ''}
          
          <!-- Upgraded Rating visual -->
          <div class="gdp-rating-card p-4 rounded-4 mt-4" style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);">
            <div class="gdp-section-label mb-3"><i class="fas fa-chart-bar text-warning"></i> Đánh giá từ người chơi</div>
            <div class="row align-items-center g-4">
              <!-- Cột điểm số lớn -->
              <div class="col-sm-5 text-center" style="border-right: 1px solid rgba(255,255,255,0.06);">
                <div class="d-inline-flex align-items-center justify-content-center rounded-circle mb-2" style="width: 80px; height: 80px; background: linear-gradient(135deg, rgba(255,215,0,0.1) 0%, rgba(255,77,109,0.1) 100%); border: 2px solid var(--gold); box-shadow: 0 0 20px rgba(255,215,0,0.15);">
                  <span style="font-size: 2.2rem; font-weight: 800; color: var(--gold);">${ratingVal}</span>
                </div>
                <div class="gdp-stars mb-1 d-block" style="font-size: 1.1rem; color: var(--gold);">${stars(ratingVal)}</div>
                <div class="text-uppercase fw-bold text-success" style="font-size: 0.72rem; letter-spacing: 1px;">
                  ${ratingVal >= 4.5 ? 'Cực kỳ tích cực' : ratingVal >= 4 ? 'Rất tích cực' : 'Khá tích cực'}
                </div>
                <span class="gdp-review-count text-muted d-block mt-1" style="font-size: 0.78rem;">(${reviewCount} đánh giá)</span>
              </div>
              
              <!-- Cột tiến trình chi tiết -->
              <div class="col-sm-7">
                <div class="d-flex flex-column gap-3">
                  <!-- Đồ họa -->
                  <div>
                    <div class="d-flex justify-content-between mb-1" style="font-size: 0.78rem;">
                      <span class="text-white-50"><i class="fas fa-palette me-2 text-info"></i>Đồ họa & Hình ảnh</span>
                      <span class="fw-bold text-info">${ratingVal >= 4.5 ? '96%' : '90%'}</span>
                    </div>
                    <div class="progress" style="height: 6px; background: rgba(255,255,255,0.05); border-radius: 99px;">
                      <div class="progress-bar" style="width: ${ratingVal >= 4.5 ? '96%' : '90%'}; background: linear-gradient(90deg, var(--neon-blue), var(--purple)); border-radius: 99px; box-shadow: 0 0 10px rgba(0,174,255,0.3);"></div>
                    </div>
                  </div>
                  <!-- Cốt truyện -->
                  <div>
                    <div class="d-flex justify-content-between mb-1" style="font-size: 0.78rem;">
                      <span class="text-white-50"><i class="fas fa-book me-2 text-primary"></i>Cốt truyện & Kịch bản</span>
                      <span class="fw-bold text-primary">${ratingVal >= 4.5 ? '94%' : '88%'}</span>
                    </div>
                    <div class="progress" style="height: 6px; background: rgba(255,255,255,0.05); border-radius: 99px;">
                      <div class="progress-bar" style="width: ${ratingVal >= 4.5 ? '94%' : '88%'}; background: linear-gradient(90deg, var(--neon-blue), var(--purple)); border-radius: 99px; box-shadow: 0 0 10px rgba(0,174,255,0.3);"></div>
                    </div>
                  </div>
                  <!-- Lối chơi -->
                  <div>
                    <div class="d-flex justify-content-between mb-1" style="font-size: 0.78rem;">
                      <span class="text-white-50"><i class="fas fa-gamepad me-2 text-success"></i>Lối chơi & Cơ chế</span>
                      <span class="fw-bold text-success">${ratingVal >= 4.5 ? '98%' : '92%'}</span>
                    </div>
                    <div class="progress" style="height: 6px; background: rgba(255,255,255,0.05); border-radius: 99px;">
                      <div class="progress-bar" style="width: ${ratingVal >= 4.5 ? '98%' : '92%'}; background: linear-gradient(90deg, var(--neon-blue), var(--purple)); border-radius: 99px; box-shadow: 0 0 10px rgba(0,174,255,0.3);"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Dummy element to satisfy animation references if any -->
            <div id="gdp-rating-bar" style="display:none; width: 0%;"></div>
          </div>

          <!-- Mock Reviews Section -->
          <div class="gdp-reviews-section mt-4" style="text-align: left;">
            <div class="gdp-section-label mb-3"><i class="fas fa-comments text-info"></i> Đánh giá tiêu biểu</div>
            <div style="display: flex; flex-direction: column; gap: 15px;">
              ${reviewsHTML}
            </div>
          </div>
        </div>

        <!-- Tab: Cấu hình -->
        <div class="gdp-tab-content" id="gdp-tab-system">
          ${req.min || req.rec ? `
          <div class="gdp-req-grid">
            ${reqBlock('⚙️ Cấu hình Tối thiểu', 'gdp-req-min', req.min, false)}
            ${reqBlock('🚀 Cấu hình Khuyến nghị', 'gdp-req-rec', req.rec, true)}
          </div>` : '<p class="gdp-req-na">Đang cập nhật yêu cầu cấu hình...</p>'}
        </div>

        <!-- Tab: Tính năng -->
        <div class="gdp-tab-content" id="gdp-tab-features">
          ${featuresHTML ? `<ul class="gdp-features-list">${featuresHTML}</ul>` : '<p>Đang cập nhật...</p>'}
          ${awardsHTML ? `
          <div class="gdp-awards" style="margin-top:20px;">
            <div class="gdp-section-label"><i class="fas fa-award"></i> Giải thưởng nổi bật</div>
            ${awardsHTML}
          </div>` : ''}
        </div>

        <!-- Suggested Games Section -->
        <div class="gdp-suggestions-section mt-4" style="border-top: 1px solid rgba(255,255,255,0.06); padding-top: 20px; text-align: left;">
          <div class="gdp-section-label mb-3"><i class="fas fa-magic text-neon-blue"></i> Có thể bạn cũng thích</div>
          <div style="display: flex; gap: 15px; flex-wrap: wrap;">
            ${suggestionsHTML || '<p style="color:var(--text-muted); font-size:0.8rem;">Đang cập nhật đề xuất...</p>'}
          </div>
        </div>
      </div>

      <!-- Cột phải: Mua hàng -->
      <div class="gdp-sidebar">
        <div class="gdp-sidebar-img">
          <img src="${screenshots[0]}" alt="${base.name}" />
        </div>

        <div class="gdp-price-block">
          ${isFree ? `
            <span class="gdp-price-free">MIỄN PHÍ</span>
          ` : hasDisc ? `
            <div class="gdp-price-old">${fmt(base.price)}</div>
            <div class="gdp-price-sale">${fmt(base.sale)}</div>
            <div class="gdp-disc-badge">Tiết kiệm ${fmt(base.price - base.sale)} (${base.disc}%)</div>
          ` : `
            <div class="gdp-price-sale">${fmt(base.price)}</div>
          `}
          
          <!-- Stock status display -->
          <div style="font-size: 0.75rem; margin-top: 8px; text-align: left; color: var(--text-muted); font-family: var(--font-main), sans-serif; display: flex; align-items: center; gap: 6px;">
            <i class="fas fa-cubes"></i> Trạng thái kho: 
            <span style="font-weight: 700; color: ${window.getGameStock(base.id) > 0 ? 'var(--neon-cyan)' : '#ff4d6d'}">
              ${window.getGameStock(base.id) > 0 ? `Còn ${window.getGameStock(base.id)} key` : 'Hết hàng'}
            </span>
          </div>
        </div>

        <div class="gdp-buy-actions">
          ${window.getGameStock(base.id) > 0 ? `
            <button class="gdp-btn-buy ripple" onclick="addToCartGlobal('${base.id}','${(base.name||'').replace(/'/g,"\\'")}',${finalPrice},'${base.img}', true); closeGameDetail();">
              <i class="fas fa-cart-plus"></i> Thêm vào giỏ
            </button>
            <button class="gdp-btn-buy-now ripple" onclick="window.showCheckoutOrderPopup([{ id: '${base.id}', name: '${(base.name||'').replace(/'/g,"\\'")}', price: ${finalPrice}, img: '${base.img}', quantity: 1 }], ${finalPrice}, true); closeGameDetail();">
              <i class="fas fa-bolt"></i> Mua Ngay
            </button>
          ` : `
            <button class="gdp-btn-buy ripple" disabled style="background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.08); color: var(--text-muted); cursor: not-allowed; width: 100%; justify-content: center; display: flex; align-items: center; gap: 8px; text-transform: uppercase;">
              <i class="fas fa-exclamation-triangle" style="color: #ff4d6d;"></i> HẾT HÀNG (OUT OF STOCK)
            </button>
          `}
        </div>

        <div class="gdp-sidebar-info">
          <div class="gdp-info-item"><i class="fas fa-building"></i><span><strong>Nhà phát triển:</strong> ${detail.developer || 'N/A'}</span></div>
          <div class="gdp-info-item"><i class="fas fa-tag"></i><span><strong>Nhà phát hành:</strong> ${detail.publisher || 'N/A'}</span></div>
          <div class="gdp-info-item"><i class="fas fa-calendar"></i><span><strong>Ngày phát hành:</strong> ${detail.releaseDate || 'N/A'}</span></div>
          <div class="gdp-info-item"><i class="fas fa-clock"></i><span><strong>Thời gian chơi:</strong> ${detail.playtime || 'N/A'}</span></div>
        </div>

        <div class="gdp-guarantee">
          <div class="gdp-guarantee-item"><i class="fas fa-shield-alt"></i> Bản quyền chính hãng</div>
          <div class="gdp-guarantee-item"><i class="fas fa-key"></i> Nhận key tức thì</div>
          <div class="gdp-guarantee-item"><i class="fas fa-undo"></i> Đổi trả trong 7 ngày</div>
          <div class="gdp-guarantee-item"><i class="fas fa-headset"></i> Hỗ trợ 24/7</div>
        </div>
      </div>
    </div>
  `;
}

/* ──────────────────────────────────────────────
   Screenshot Slider Logic
────────────────────────────────────────────── */
function initScreenshotSlider(screenshots) {
  let current = 0;
  const total = screenshots.length;
  const slides = document.querySelectorAll('.gdp-slide');
  const thumbs = document.querySelectorAll('.gdp-thumb');
  const counter = document.getElementById('gdp-slide-count');

  function goTo(idx) {
    slides[current].classList.remove('gdp-slide-active');
    thumbs[current].classList.remove('gdp-thumb-active');
    current = (idx + total) % total;
    slides[current].classList.add('gdp-slide-active');
    thumbs[current].classList.add('gdp-thumb-active');
    if (counter) counter.textContent = `${current + 1} / ${total}`;
    
    // Cập nhật nền Ambient Glow
    const ambientBg = document.getElementById('gdp-ambient-bg');
    if (ambientBg) {
      ambientBg.style.backgroundImage = `url('${screenshots[current]}')`;
    }
  }

  document.getElementById('gdp-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('gdp-next')?.addEventListener('click', () => goTo(current + 1));
  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => goTo(i)));

  // Auto-slide mỗi 4 giây
  let autoSlide = setInterval(() => goTo(current + 1), 4000);
  document.getElementById('gdp-slider')?.addEventListener('mouseenter', () => clearInterval(autoSlide));
  document.getElementById('gdp-slider')?.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => goTo(current + 1), 4000);
  });
}

/* ──────────────────────────────────────────────
   Tab switching
────────────────────────────────────────────── */
function initPopupTabs() {
  const tabBtns    = document.querySelectorAll('.gdp-tab');
  const tabContents = document.querySelectorAll('.gdp-tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const target = this.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      const el = document.getElementById(`gdp-tab-${target}`);
      if (el) el.classList.add('active');
    });
  });
}

/* ──────────────────────────────────────────────
   Animate rating bar
────────────────────────────────────────────── */
function animateRatingBar(rating) {
  const bar = document.getElementById('gdp-rating-bar');
  if (!bar) return;
  const pct = (rating / 5) * 100;
  setTimeout(() => { bar.style.width = pct + '%'; }, 100);
}

/* ──────────────────────────────────────────────
   Tự động inject overlay hoặc load chi tiết game 
   tùy thuộc vào việc trang hiện tại là trang chi tiết 
   hay là trang bình thường cần popup (phòng hờ)
────────────────────────────────────────────── */
const isStandalonePage = window.location.pathname.includes('gamedetail.html');

if (!isStandalonePage) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.body) injectPopupDOM();
    });
  } else {
    if (document.body) {
      injectPopupDOM();
    } else {
      document.addEventListener('DOMContentLoaded', injectPopupDOM);
    }
  }
} else {
  document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get('id');
    if (gameId) {
      const base = findGameById(gameId);
      if (base) {
        // Cập nhật tiêu đề trang
        document.title = base.name + ' – UmiaGame Store';

        // Lấy chi tiết mở rộng
        const detail = gameDetailDB[gameId] || {};
        const isFree     = base.price === 0 && base.sale === 0;
        const hasDisc    = base.disc > 0;
        const finalPrice = hasDisc ? base.sale : base.price;

        const screenshots = detail.screenshots || [base.img];
        const tags        = detail.tags || [base.genre];
        const features    = detail.features || [];
        const awards      = detail.awards || [];
        const req         = detail.requirements || {};

        const container = document.getElementById('gdp-content-container');
        if (container) {
          container.innerHTML = buildPopupHTML(base, detail, { isFree, hasDisc, finalPrice, screenshots, tags, features, awards, req });
          
          // Ẩn nút Đóng (close button) của popup
          const closeBtn = container.querySelector('.gdp-close');
          if (closeBtn) closeBtn.style.display = 'none';

          // Khởi tạo các slider và tabs
          initScreenshotSlider(screenshots);
          initPopupTabs();
          animateRatingBar(detail.rating || base.rating || 4);
        }
      } else {
        renderError('Không tìm thấy dữ liệu trò chơi.');
      }
    } else {
      renderError('Không có trò chơi nào được chọn.');
    }
  });

  function renderError(msg) {
    const container = document.getElementById('gdp-content-container');
    if (container) {
      container.innerHTML = `
        <div class="text-center py-5 text-white">
          <i class="fas fa-exclamation-triangle fa-3x mb-3 text-warning"></i>
          <h4>${msg}</h4>
          <a href="allgame.html" class="btn btn-primary mt-3"><i class="fas fa-arrow-left"></i> Quay lại Cửa hàng</a>
        </div>
      `;
    }
  }
}
