/* ============================================================
   Cửa hàng UmiaGame – lienhe.js
   Logic tương tác cho Trang liên hệ
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------
     1. HIỆU ỨNG ĐẾM SỐ TĂNG DẦN CHO PHẦN THỐNG KÊ (DYNAMIC COUNT-UP ANIMATION)
     ----------------------------------------------------------- */
  const statValues = document.querySelectorAll('.stat-value[data-target]');
  
  // Intersection Observer để bắt đầu hiệu ứng khi phần tử hiển thị trên màn hình
  const countUpObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stat = entry.target;
        const target = parseInt(stat.getAttribute('data-target'));
        const suffix = stat.getAttribute('data-suffix') || '';
        const duration = 2000; // Thời gian chạy hiệu ứng là 2 giây (2000ms)
        const startTime = performance.now();

        function updateCount(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Hàm Ease out quadratic để làm mượt chuyển động đếm số
          const easeProgress = progress * (2 - progress);
          const currentValue = Math.floor(easeProgress * target);

          // Định dạng thêm dấu chấm phân cách hàng nghìn, ví dụ: 50000 -> 50.000
          stat.innerText = currentValue.toLocaleString('de-DE') + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            stat.innerText = target.toLocaleString('de-DE') + suffix;
          }
        }

        requestAnimationFrame(updateCount);
        observer.unobserve(stat); // Chỉ chạy hiệu ứng đếm một lần duy nhất
      }
    });
  }, { threshold: 0.1 });

  statValues.forEach(stat => countUpObserver.observe(stat));

  /* -----------------------------------------------------------
     2. HIỆU ỨNG SÓNG LAN TỎA (RIPPLE EFFECT) KHI CLICK VÀO THẺ
     ----------------------------------------------------------- */
  const cards = document.querySelectorAll('.quick-card, .social-card, .stat-card');
  cards.forEach(card => {
    card.addEventListener('click', function (e) {
      // Tính toán tọa độ click để tạo hiệu ứng sóng lan từ điểm click
      let x = e.clientX - e.target.getBoundingClientRect().left;
      let y = e.clientY - e.target.getBoundingClientRect().top;
      
      let ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.background = 'rgba(255, 255, 255, 0.08)';
      ripple.style.transform = 'translate(-50%, -50%)';
      ripple.style.borderRadius = '50%';
      ripple.style.pointerEvents = 'none';
      ripple.style.width = '0px';
      ripple.style.height = '0px';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.animation = 'rippleEffect 0.6s linear';
      
      // Xóa các hiệu ứng sóng cũ để tránh trùng lặp
      const existingRipples = this.querySelectorAll('.custom-ripple');
      existingRipples.forEach(r => r.remove());
      
      ripple.classList.add('custom-ripple');
      this.appendChild(ripple);
    });
  });

  // Chèn thẻ style chứa keyframe animation của hiệu ứng sóng
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = `
    @keyframes rippleEffect {
      0% {
        width: 0px;
        height: 0px;
        opacity: 0.5;
      }
      100% {
        width: 500px;
        height: 500px;
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(styleSheet);
});
