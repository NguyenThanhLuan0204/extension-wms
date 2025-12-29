// ===== AUTO CLICK "4. HOÀN TẤT" TRONG REVIEW JOBCARD =====
(function () {
  console.log('⏳ Đang chờ trang ReviewJobCard load...');

  const timer = setInterval(() => {
    // selector chính xác theo HTML bạn gửi
    const finishLink = document.querySelector(
      'a.a[href*="/Jobcard/FinishJobcard"] span.lbl'
    );

    if (finishLink && finishLink.textContent.includes('Hoàn tất')) {
      clearInterval(timer);

      console.log('✅ Đã tìm thấy nút 4. Hoàn tất');

      // click thẻ <a> cha
      finishLink.closest('a').click();
      console.log('🚀 Đã click 4. Hoàn tất');
    }
  }, 300);

  // fail-safe
  setTimeout(() => {
    clearInterval(timer);
    console.warn('⏰ Không tìm thấy nút Hoàn tất sau 20s');
  }, 20000);
})();
