console.log('🚀 Auto FinishJobcard loaded');

// helper chờ element
function waitForElement(selector, callback, interval = 200, timeout = 20000) {
  const start = Date.now();
  const timer = setInterval(() => {
    const el = document.querySelector(selector);
    if (el) {
      clearInterval(timer);
      callback(el);
    } else if (Date.now() - start > timeout) {
      clearInterval(timer);
      console.warn('⏰ Timeout:', selector);
    }
  }, interval);
}

(function () {
  // 1️⃣ Chọn kết quả hoàn tất = Phần mềm
  waitForElement('#slFinish', select => {
    select.value = '34'; // Phần mềm
    select.dispatchEvent(new Event('change', { bubbles: true }));
    console.log('✅ Đã chọn: Phần mềm');
  });

  // 2️⃣ Điền ghi chú
  waitForElement('#txtNote', note => {
    note.value = 'Đồng hồ thông minh mất kết nối → reset sản phẩm';
    note.dispatchEvent(new Event('input', { bubbles: true }));
    note.dispatchEvent(new Event('change', { bubbles: true }));
    console.log('📝 Đã điền ghi chú');
  });
})();
