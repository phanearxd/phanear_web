(() => {
  "use strict";
  const kgInput = document.getElementById("kg-input");
  const packSelect = document.getElementById("pack-select");
  const calcResult = document.getElementById("calc-result");

  const updateCalc = () => {
    if (!kgInput || !packSelect || !calcResult) return;
    const kg = Math.max(0, Number(kgInput.value) || 0);
    const packSize = Number(packSelect.value) || 10;
    const units = Math.ceil(kg / packSize);
    const tons = (kg / 1000).toFixed(2);
    calcResult.textContent = "";
    const prefix = document.createTextNode("Estimasi: ");
    const strong = document.createElement("strong");
    strong.textContent = `${units.toLocaleString("id-ID")} unit kemasan`;
    const suffix = document.createTextNode(` (${tons} Metrik Ton)`);
    calcResult.append(prefix, strong, suffix);
  };

  kgInput?.addEventListener("input", updateCalc);
  packSelect?.addEventListener("change", updateCalc);

  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  };

  const form = document.getElementById("charnesia-form");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("ch-name").value.trim();
    const type = document.getElementById("ch-type").value;
    const grade = document.getElementById("ch-grade").value;
    const notes = document.getElementById("ch-notes").value.trim();
    if (!name || !notes) {
      showToast("Mohon lengkapi nama PIC dan detail kebutuhan.");
      return;
    }
    const body = `Halo Charnesia (PHANEAR),\n\nPIC / Perusahaan: ${name}\nPeran: ${type}\nVarian Produk: ${grade}\nDetail Kebutuhan:\n${notes}\n`;
    try {
      await navigator.clipboard.writeText(body);
      showToast("Draf disalin & membuka email...");
    } catch {
      showToast("Membuka email...");
    }
    window.location.href = `mailto:squerd8@gmail.com?subject=${encodeURIComponent(`[Charnesia B2B] ${type} - ${name}`)}&body=${encodeURIComponent(body)}`;
  });
})();
