// ===== GIAI ĐOẠN 1: SEARCH + MỞ JOBCARD =====
(function () {
  // 1️⃣ Popup nhập mã
  const key = prompt('Nhập IMEI / JobCard / Serial cần tìm:');
  if (!key) {
    alert('❌ Chưa nhập mã, dừng script');
    return;
  }

  // 2️⃣ Nhập vào ô search
  const input = document.getElementById('txtKeySearch');
  if (!input) {
    alert('❌ Không tìm thấy ô tìm kiếm');
    return;
  }

  input.focus();
  input.value = key;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));

  // 3️⃣ Bấm nút tìm kiếm (ưu tiên gọi hàm gốc)
  if (typeof SearchJobcard === 'function') {
    SearchJobcard();
    console.log('🔍 Đã gọi SearchJobcard()');
  } else {
    document.getElementById('btnSearch')?.click();
    console.log('🔍 Đã click nút Tìm kiếm');
  }

  // 4️⃣ Chờ kết quả → mở JobCard
  const timer = setInterval(() => {
    const jobLink = document.querySelector(
      'a.component-a[href*="/Jobcard/ReviewJobCard"]'
    );

    if (jobLink) {
      clearInterval(timer);
      console.log('📄 Đã tìm thấy JobCard, đang mở...');
      jobLink.click(); // 👉 LOAD TRANG MỚI
    }
  }, 300);

  // Fail-safe: 20s không có kết quả
  setTimeout(() => {
    clearInterval(timer);
    console.warn('⏰ Không tìm thấy JobCard sau 20s');
  }, 20000);
})();
