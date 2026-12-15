(() => {
  "use strict";
  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  };

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      document.querySelectorAll(".product-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  const itemInput = document.getElementById("c-item");
  document.querySelectorAll(".btn-select").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (itemInput) itemInput.value = btn.dataset.item || "";
      document.getElementById("preorder")?.scrollIntoView({ behavior: "smooth" });
      showToast("Artikel dipilih ke formulir pre-order.");
    });
  });

  const form = document.getElementById("clothing-form");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const role = document.getElementById("c-role").value;
    const item = document.getElementById("c-item").value.trim();
    const size = document.getElementById("c-size").value.trim();
    if (!name) {
      showToast("Mohon isi nama atau instansi terlebih dahulu.");
      return;
    }
    const text = `Halo PHANEAR Clothing,\n\nNama: ${name}\nKeperluan: ${role}\nArtikel: ${item || "-"}\nUkuran/Jumlah: ${size || "-"}\n\nDikirim melalui draf website PHANEAR Clothing.`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Draf disalin ke clipboard & membuka aplikasi email...");
    } catch {
      showToast("Membuka aplikasi email...");
    }
    window.location.href = `mailto:squerd8@gmail.com?subject=${encodeURIComponent(`[PHANEAR Clothing] ${role} - ${name}`)}&body=${encodeURIComponent(text)}`;
  });
})();
