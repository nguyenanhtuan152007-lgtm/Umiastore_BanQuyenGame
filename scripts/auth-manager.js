/* === TRÌNH QUẢN LÝ TÀI KHOẢN & LƯU TRỮ NGƯỜI DÙNG (auth-manager.js) === */
'use strict';

const authManager = {
  // Lấy danh sách tài khoản từ bộ nhớ trình duyệt
  getUsers() {
    return JSON.parse(localStorage.getItem('umia_users')) || [];
  },

  // Lấy thông tin tài khoản đang đăng nhập hiện tại
  getCurrentUser() {
    return JSON.parse(localStorage.getItem('umia_current_user')) || null;
  },

  // Đăng ký tài khoản mới
  register(fullname, username, email, password) {
    const users = this.getUsers();
    
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase()) || 
        username.toLowerCase() === 'umescarlet' || 
        username.toLowerCase() === 'miacute') {
      return { success: false, message: 'Tên đăng nhập đã tồn tại trên hệ thống!' };
    }
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Địa chỉ Email này đã được sử dụng!' };
    }

    const newUser = {
      fullname,
      username,
      email,
      password,
      balance: 50000, // Tặng ngay 50.000đ vào ví ảo khi đăng ký mới
      purchaseHistory: []
    };

    users.push(newUser);
    localStorage.setItem('umia_users', JSON.stringify(users));
    return { success: true, user: newUser };
  },

  // Đăng nhập hệ thống
  login(usernameOrEmail, password) {
    const isUmescarlet = usernameOrEmail.toLowerCase() === 'umescarlet' && password === 'ff.vn.com';
    const isMiacute = usernameOrEmail.toLowerCase() === 'miacute' && password === '15112007';

    if (isUmescarlet || isMiacute) {
      const adminUser = {
        fullname: isUmescarlet ? 'Admin' : 'Miu Cute',
        username: isUmescarlet ? 'umescarlet' : 'miacute',
        email: isUmescarlet ? 'admin@umia.vn' : 'miacute@umia.vn',
        password: password,
        role: 'admin',
        balance: 999999999, // Hỗ trợ logic mua game giả lập
        purchaseHistory: []
      };
      localStorage.setItem('umia_current_user', JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    }

    const users = this.getUsers();
    const user = users.find(u => 
      (u.username.toLowerCase() === usernameOrEmail.toLowerCase() || u.email.toLowerCase() === usernameOrEmail.toLowerCase()) && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Tên đăng nhập hoặc mật khẩu không chính xác!' };
    }

    localStorage.setItem('umia_current_user', JSON.stringify(user));
    return { success: true, user };
  },

  // Đăng xuất tài khoản
  logout() {
    localStorage.removeItem('umia_current_user');
    window.location.reload();
  },

  // Cộng tiền (Nạp ví ảo)
  deposit(amount) {
    const user = this.getCurrentUser();
    if (!user) return false;

    if (user.role !== 'admin') {
      user.balance += parseInt(amount);
    }
    this.updateUserInDB(user);
    return true;
  },

  // Xử lý trừ tiền khi ấn Thanh toán từ giỏ hàng sidebar
  processPurchase(items, totalCost) {
    const user = this.getCurrentUser();
    if (!user) return { success: false, message: 'Vui lòng đăng nhập tài khoản!' };
    
    const isAdmin = user.role === 'admin';
    if (!isAdmin && user.balance < totalCost) {
      return { success: false, message: 'Số dư ví không đủ để thanh toán đơn hàng này!' };
    }

    // Đọc kho key từ LocalStorage
    const inventory = JSON.parse(localStorage.getItem('umia_keys_inventory')) || {};
    
    // Kiểm tra kho trước khi trừ tiền
    for (const item of items) {
      const keys = inventory[item.id] || [];
      const qtyNeeded = item.quantity || 1;
      if (keys.length < qtyNeeded) {
        return { success: false, message: `Xin lỗi, game "${item.name}" trong kho chỉ còn ${keys.length} key, không đủ số lượng đặt mua!` };
      }
    }

    if (!isAdmin) {
      user.balance -= totalCost;
    }
    
    // Lưu thông tin game vào lịch sử của người dùng và phát key từ kho
    items.forEach(item => {
      const qty = item.quantity || 1;
      const keys = inventory[item.id] || [];
      for (let i = 0; i < qty; i++) {
        const keyGame = keys.pop(); // Lấy key thực tế từ kho hàng ra
        user.purchaseHistory.push({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: 1, // Mỗi dòng tương ứng với 1 key duy nhất
          date: new Date().toLocaleDateString('vi-VN') + ' ' + new Date().toLocaleTimeString('vi-VN'),
          keyGame: keyGame
        });
      }
      inventory[item.id] = keys; // Lưu lại số lượng key còn lại sau khi phát
    });

    localStorage.setItem('umia_keys_inventory', JSON.stringify(inventory));
    this.updateUserInDB(user);
    return { success: true, currentBalance: user.balance };
  },

  // Cập nhật lại thông tin đồng bộ về bộ nhớ tổng danh sách user
  updateUserInDB(user) {
    localStorage.setItem('umia_current_user', JSON.stringify(user));
    if (user.role === 'admin') return;
    const users = this.getUsers();
    const index = users.findIndex(u => u.username.toLowerCase() === user.username.toLowerCase());
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem('umia_users', JSON.stringify(users));
    }
  }
};