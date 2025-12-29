// ===== HELPER: chờ element =====
function waitForElement(selector, callback, interval = 100, timeout = 10000) {
  const start = Date.now();
  const timer = setInterval(() => {
    const el = document.querySelector(selector);
    if (el) {
      clearInterval(timer);
      callback(el);
    } else if (Date.now() - start > timeout) {
      clearInterval(timer);
      console.warn('Timeout chờ:', selector);
    }
  }, interval);
}

// ===== MAIN SCRIPT =====
(function () {
  const imei = prompt('Nhập IMEI cần tạo JobCard:');
  if (!imei) {
    alert('Chưa nhập IMEI, dừng script');
    return;
  }

  // 1️⃣ Nhập IMEI + Search
  document.querySelector('#txtKeySearch').value = imei;
  document.getElementById('btnDoSearch').click();

  // 2️⃣ CHỌN GIỚI TÍNH NGAY KHI SEARCH XONG
 (function waitForNameAndSetGender() {
  const nameInput = document.getElementById('txtNameLH');
  const gender = document.getElementById('selGender');

  if (!nameInput || !gender) {
    return setTimeout(waitForNameAndSetGender, 100);
  }

  const name = nameInput.value.trim().toLowerCase();

  // ⛔ chưa có tên → chờ tiếp
  if (!name) {
    return setTimeout(waitForNameAndSetGender, 100);
  }

  // ✅ ĐÃ CÓ TÊN → xác định giới tính
  const targetGender = name.includes('thị')||name.includes('chị') ? '0' : '1';
  console.log('AUTO GENDER =', targetGender, 'NAME =', name);

  const forceGender = setInterval(() => {
    if (gender.value !== targetGender) {
      gender.value = targetGender;
      gender.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      clearInterval(forceGender);
    }
  }, 100);

  setTimeout(() => clearInterval(forceGender), 5000);
})();


  // 3️⃣ Chờ JobCardType
  waitForElement('#slJobcardType', jobType => {
    jobType.value = '50';
    jobType.dispatchEvent(new Event('change', { bubbles: true }));

    // 4️⃣ Ngoại quan bình thường
    const multiBtn = document.querySelector('button.ui-multiselect');
    multiBtn?.click();

    waitForElement(
      'input[name="multiselect_slExternalInspection"][value="4394"]',
      exCheckbox => {
        if (!exCheckbox.checked) exCheckbox.click();
        setTimeout(() => multiBtn?.click(), 100);
      }
    );

    // 5️⃣ SYMPTOM – BẮT BUỘC TUẦN TỰ
    waitForElement('#slSymptomGroup', symptomGroup => {
      symptomGroup.value = '85'; // Phần mềm
      symptomGroup.dispatchEvent(new Event('change', { bubbles: true }));

      // 6️⃣ Chờ tình trạng lỗi
      waitForElement('#slSymptom option[value="406"]', () => {
        const symptom = document.getElementById('slSymptom');
        symptom.value = '406'; // Mở khóa máy
        symptom.dispatchEvent(new Event('change', { bubbles: true }));

        // 7️⃣ Mô tả + bấm dấu +
        waitForElement('#txtDessAddSymptom', desc => {
          desc.value = 'Đồng hồ thông minh mất kết nối → reset sản phẩm';
          desc.dispatchEvent(new Event('input', { bubbles: true }));
          desc.dispatchEvent(new Event('change', { bubbles: true }));

          const plusBtn = document.querySelector(
            'span.cs-ic1-plus[onclick*="addPlusSymptom"]'
          );

          if (plusBtn) {
            plusBtn.click();
          } else if (typeof addPlusSymptom === 'function') {
            addPlusSymptom(
              'symptom',
              'slSymptomGroup',
              'slSymptom',
              'txtDessAddSymptom'
            );
          }
        });
      });
    });

    // 8️⃣ Ghi chú
    waitForElement('#txtNote', note => {
      note.value = 'Đồng hồ thông minh mất kết nối → reset sản phẩm';
      note.dispatchEvent(new Event('input', { bubbles: true }));
      note.dispatchEvent(new Event('change', { bubbles: true }));
    });

    // 9️⃣ Tick JobCard bình thường
    const chkJob = document.getElementById('chkJobNormal');
    if (chkJob && !chkJob.checked) chkJob.click();
  });
})();
