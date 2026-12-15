(() => {
  "use strict";
  const articles = [
    {
      topic: "LITERASI HUKUM",
      title: "Anatomi Dasar Perjanjian Kerja Sama (PKS) untuk Usaha Tahap Awal",
      paragraphs: [
        "Dalam praktik usaha mikro maupun rintisan, banyak kolaborasi dimulai atas dasar saling percaya tanpa dokumen tertulis. Masalah biasanya muncul bukan saat usaha baru dimulai, melainkan ketika arus kas mulai masuk atau terjadi perbedaan ekspektasi pembagian tugas.",
        "Berdasarkan prinsip hukum perdata Indonesia (Pasal 1320 KUHPerdata), perjanjian yang sah membutuhkan kesepakatan para pihak, kecakapan, objek tertentu, dan sebab yang halal. Untuk meminimalkan risiko sengketa, setiap PKS minimal memuat: (1) identitas dan peran masing-masing pihak, (2) ruang lingkup modal atau barang yang diserahkan, (3) mekanisme pembagian hasil bersih, (4) jangka waktu evaluasi, dan (5) prosedur penyelesaian perselisihan."
      ]
    },
    {
      topic: "BISNIS & OPERASIONAL",
      title: "Disiplin Pencatatan HPP Menggunakan Spreadsheet Sebelum Memilih Perangkat Lunak Rumit",
      paragraphs: [
        "Kesalahan umum dalam penetapan harga jual produk fisik adalah hanya menghitung biaya bahan baku utama tanpa memasukkan penyusutan kemasan, biaya pengiriman sampel, serta selisih retur.",
        "Menggunakan lembar kerja terstruktur (Microsoft Excel) memungkinkan pemilik usaha memisahkan komponen Fixed Cost dan Variable Cost secara transparan sehingga margin kotor per unit dapat dipantau sebelum skala produksi diperbesar."
      ]
    },
    {
      topic: "EKONOMI & KEBIJAKAN",
      title: "Peluang Hilirisasi Biomassa Skala Menengah di Sektor Kuliner Domestik",
      paragraphs: [
        "Tempurung kelapa merupakan komoditas melimpah di berbagai wilayah pesisir Indonesia. Ketika diolah menjadi briket arang dengan kadar abu rendah dan nilai kalori stabil, nilai tambahnya meningkat signifikan dibanding penjualan bahan mentah.",
        "Tantangan utama pemasok lokal terletak pada konsistensi pengeringan dan pengemasan standar B2B—celah inilah yang menjadi fokus koordinasi kualitas pada rantai pasok komoditas."
      ]
    }
  ];

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const topic = btn.dataset.topic;
      document.querySelectorAll(".article-item").forEach((item) => {
        const match = topic === "all" || item.dataset.topic === topic;
        item.classList.toggle("hidden", !match);
      });
    });
  });

  const modal = document.getElementById("reader-modal");
  const modalTopic = document.getElementById("modal-topic");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  document.querySelectorAll(".read-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.article);
      const data = articles[idx];
      if (!data || !modal) return;
      modalTopic.textContent = data.topic;
      modalTitle.textContent = data.title;
      modalBody.textContent = "";
      data.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        modalBody.appendChild(p);
      });
      modal.showModal();
    });
  });

  document.getElementById("close-modal")?.addEventListener("click", () => modal?.close());
})();
