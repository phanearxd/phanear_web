(() => {
  "use strict";
  const targetInput = document.getElementById("target-id");
  const sumService = document.getElementById("sum-service");
  const sumTarget = document.getElementById("sum-target");
  const sumDenom = document.getElementById("sum-denom");
  const sumPay = document.getElementById("sum-pay");

  document.querySelectorAll(".service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".service-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (sumService) sumService.textContent = btn.dataset.service || "";
      if (targetInput && btn.dataset.placeholder) targetInput.placeholder = btn.dataset.placeholder;
    });
  });

  targetInput?.addEventListener("input", () => {
    const val = targetInput.value.trim();
    if (sumTarget) sumTarget.textContent = val || "Belum diisi";
  });

  document.querySelectorAll(".denom-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".denom-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (sumDenom) sumDenom.textContent = btn.dataset.denom || "";
    });
  });

  document.querySelectorAll(".pay-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pay-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (sumPay) sumPay.textContent = btn.dataset.pay || "";
    });
  });

  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  };

  document.getElementById("copy-order-btn")?.addEventListener("click", async () => {
    const summary = `[PHANEAR TopUp — Sandbox Order]\nLayanan: ${sumService?.textContent}\nID Tujuan: ${sumTarget?.textContent}\nPaket: ${sumDenom?.textContent}\nKanal Bayar: ${sumPay?.textContent}`;
    try {
      await navigator.clipboard.writeText(summary);
      showToast("Format konfigurasi pesanan berhasil disalin.");
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
  });
})();
