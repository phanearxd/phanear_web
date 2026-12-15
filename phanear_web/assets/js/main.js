(() => {
  "use strict";

  const translations = {
    en: {
      skip: "Skip to content",
      navPortfolio: "Portfolio",
      navInvestor: "Investor & Strategy",
      navPartnership: "Partnership",
      navDocuments: "Documents",
      navGovernance: "Governance",
      homeLink: "Home",
      governanceLink: "Governance",
      privacyLink: "Privacy",
      termsLink: "Terms",
      backTop: "Back to top ↑",
      backHome: "← Back to PHANEAR Home",
      rights: "All rights reserved.",
      legalShort:
        "PHANEAR is an independent business brand operating in Indonesia. Its initiatives are not represented as a registered holding company or separate legal entities unless formally established and documented.",
      statusDev: "In Development",
      visitMicrosite: "Visit unit microsite ↗",
      openPartnerForm: "Open partnership proposal form",
      linkDocuments: "Access company brief ↗",
      linkGovernance: "Review brand governance ↗",

      heroEyebrow: "Independent business brand",
      heroLine1: "One brand.",
      heroLine2: "Multiple ventures.",
      heroDescription:
        "PHANEAR coordinates four sector-focused business initiatives under a unified identity, structured documentation, and disciplined operational governance.",
      ctaInvestor: "Investor & strategy brief",
      ctaPartner: "Propose a partnership →",
      heroFootnote: "Transparent stage reporting. Zero inflated claims.",
      aboutKicker: "Corporate identity & structure",
      aboutHeading: "Built on clarity.<br><em>Governed with discipline.</em>",
      aboutLead:
        "PHANEAR serves as an independent umbrella brand connecting four distinct initiatives across physical trade, apparel, digital media, and digital goods.",
      aboutBody:
        "Rather than making premature claims of holding-company incorporation, PHANEAR operates transparently as a founder-led brand architecture. Each initiative maintains its own subdomain, market focus, and staged validation roadmap, while sharing unified standards in documentation, legal awareness, and partner communication.",
      principleOne: "Factual stage transparency",
      principleTwo: "Documented partner agreements",
      principleThree: "Modular sector execution",
      venturesKicker: "Business portfolio",
      venturesHeading: "Four ventures.<br><em>Dedicated microsites.</em>",
      venturesAside:
        "Each unit operates on a dedicated subdomain with transparent operational status and clear monetization mechanics.",
      apparelCategory: "APPAREL & IDENTITY",
      apparelDesc:
        "Contemporary apparel and everyday wear line focused on clean visual identity, small-batch production validation, and direct-to-consumer distribution.",
      apparelModel: "Model: Direct & pre-order product sales",
      tradeCategory: "TRADE & BIOMASS ENERGY",
      tradeDesc:
        "Commodity trade initiative bridging local biomass resources—specifically charcoal briquettes and energy derivatives—with commercial hospitality and B2B buyers.",
      tradeModel: "Model: B2B wholesale & supply coordination",
      mediaCategory: "DIGITAL MEDIA & EDITORIAL",
      mediaDesc:
        "Curated digital publication covering business operations, public policy, legal literacy, and practical economic insights for Indonesian readers.",
      mediaModel: "Model: Editorial sponsorship & digital readership",
      digitalCategory: "DIGITAL PRODUCTS",
      digitalDesc:
        "Digital distribution service for game vouchers, prepaid credits, and utility top-ups designed around transparent pricing and reliable fulfilment workflows.",
      digitalModel: "Model: Transaction margin on digital goods",
      ventureNote:
        "Status disclosure: All four units are currently in structured development and market preparation. No active commercial revenue or customer volume is claimed prior to verified transaction records.",
      viewPortfolioDetail: "Inspect detailed portfolio matrix",
      directionKicker: "Strategic thesis & investor readiness",
      visionQuote:
        "Credibility begins with honest reporting, clear unit economics, and enforceable agreements.",
      thesisLabel: "ECOSYSTEM THESIS",
      thesisText:
        "Combine low-overhead digital infrastructure with real-sector trade and consumer products, validating each unit before scaling capital commitment.",
      collabLabel: "PARTNERSHIP APPROACH",
      collabText:
        "Open to supplier alliances, distribution partners, and project-based co-investment governed by written contracts under Indonesian law.",
      openInvestorHub: "Open Investor & Strategy Hub",
      founderKicker: "Founder & verified background",
      founderRole: "Founder of PHANEAR · Indonesia",
      credEduLabel: "EDUCATION",
      credEduVal: "S1 Ilmu Hukum (In Progress) — Universitas Terbuka",
      credSkillLabel: "CORE CAPABILITIES",
      credSkillVal:
        "Administration, Documentation & Data Processing (Word & Excel)",
      credFocusLabel: "INDEPENDENT STUDY",
      credFocusVal: "Web Architecture & Application Security",
      founderBio:
        "Hanif Maulana Ibrohim leads the brand architecture, operational planning, and partner documentation of PHANEAR. He is currently pursuing an undergraduate Bachelor of Laws degree (S1 Ilmu Hukum) at Universitas Terbuka, bringing foundational legal awareness to business structuring and partnership agreements.",
      founderBio2:
        "His practical background includes operational and administrative roles across manufacturing, logistics, and hospitality environments—specifically at PT Yixin Maju Indonesia, PT Presindo Central Brebes, CV. Perdana Pratama, and RM. Ciganea 260B—paired with strong proficiency in structured documentation and spreadsheet analysis (Microsoft Word and Excel). Alongside business operations, he actively pursues self-directed study in web development and application security.",
      founderQuote:
        "“Build on verifiable facts, document every commitment, and earn trust through disciplined execution.”",
      pillarsKicker: "Ecosystem navigation",
      pillarsHeading: "Corporate<br><em>information center.</em>",
      pillarsAside:
        "Direct access to business documentation, partnership intake, governance disclosures, and legal policies.",
      cardInvestorTitle: "Investor Relations",
      cardInvestorText:
        "Executive summary, market problem-solution fit, monetization models, capital governance, and investor FAQ.",
      cardPartnerTitle: "Partnership Desk",
      cardPartnerText:
        "Structured proposal intake for suppliers, distributors, media collaborators, and project co-investors.",
      cardDocsTitle: "Documents & Media Kit",
      cardDocsText:
        "Printable executive company brief, official vector brand marks, and standard communication guidelines.",
      cardGovTitle: "Brand Governance",
      cardGovText:
        "Clear disclosure of PHANEAR's independent brand status, legal boundaries, and verification standards.",
      contactKicker: "Direct correspondence",
      contactHeading: "Initiate a serious<br><em>business dialogue.</em>",
      contactText:
        "For strategic partnerships, supplier inquiries, or due-diligence questions regarding any PHANEAR initiative, reach out via official email or the partnership desk.",
      copyEmail: "Copy official email address",
      emailNote: "Direct email correspondence is handled by the founder.",
      footerTagline: "One brand. Multiple ventures.",

      portKicker: "BUSINESS PORTFOLIO",
      portHeading: "Operational scope &<br><em>venture architecture.</em>",
      portLead:
        "A transparent overview of each PHANEAR business unit, its target customer segment, monetization structure, and current development stage.",
      portNotice:
        "Transparency Standard: Operational statuses below reflect current preparation realities. PHANEAR does not report unverified sales volume, customer counts, or commercial traction prior to documented execution.",
      thUnit: "Business Unit",
      thSector: "Sector & Offering",
      thTarget: "Target Market",
      thRevenue: "Revenue Mechanism",
      thStatus: "Current Status",
      thMicrosite: "Subdomain",
      row1Sector: "Apparel & everyday wear",
      row1Target: "Young adults & minimalist fashion buyers",
      row1Rev: "Direct retail & batch pre-order margin",
      row2Sector: "Charcoal briquettes & biomass energy products",
      row2Target: "Hospitality, F&B grill operators & B2B traders",
      row2Rev: "B2B bulk distribution & supply margin",
      row3Sector: "Curated digital media & policy/business analysis",
      row3Target: "Professionals, students & general readers",
      row3Rev: "Sponsored placements & brand partnerships",
      row4Sector: "Game vouchers, mobile credit & digital goods",
      row4Target: "Retail gamers & daily digital consumers",
      row4Rev: "Per-transaction retail spread",
      p1Body:
        "Focused on designing and distributing essential apparel with consistent brand identity. Current priorities include vendor sampling, fabric quality verification, and lean batch production to avoid excess inventory risk.",
      p1Li1: "Partnership Need: Reliable garment manufacturers (konveksi) and fabric suppliers.",
      p1Li2: "Validation Gate: Verified sample quality and unit-cost sheet prior to public catalog launch.",
      p2Body:
        "Positioned in the biomass energy and charcoal briquette trade sector. Designed to connect regional production capacity with domestic commercial buyers and long-term trade partners through standardized specification sheets.",
      p2Li1: "Partnership Need: Production workshops with consistent ash-content and calorific standards, plus commercial off-takers.",
      p2Li2: "Validation Gate: Supply-chain reliability audit and sample testing before binding supply contracts.",
      p3Body:
        "An independent digital media platform emphasizing structured, readable analysis on business fundamentals, legal literacy, and current developments without clickbait sensationalism.",
      p3Li1: "Partnership Need: Contributing writers, subject-matter reviewers, and ethical brand sponsors.",
      p3Li2: "Validation Gate: Editorial style guide and consistent publishing cadence.",
      p4Body:
        "A digital goods storefront engineered for fast delivery of game vouchers, mobile data packages, and prepaid utilities using established third-party distributor APIs.",
      p4Li1: "Partnership Need: Primary digital aggregator/H2H providers with high uptime and competitive wholesale rates.",
      p4Li2: "Validation Gate: End-to-end payment reconciliation and customer support SOP.",
      portCtaTitle: "Interested in collaborating on a specific unit?",
      portCtaText:
        "Submit a structured inquiry specifying your role as a supplier, distributor, or project partner.",

      invKicker: "INVESTOR & PARTNERSHIP RELATIONS",
      invHeading: "Disciplined venture building.<br><em>Transparent collaboration.</em>",
      invLead:
        "Executive overview of PHANEAR's strategic thesis, revenue architecture, risk controls, and engagement framework for prospective partners.",
      invDisclaimer:
        "Regulatory & Financial Disclosure: This page is an informational business brief, not a public securities offering or financial solicitation. PHANEAR does not publish speculative valuations, unverified traction figures, or guaranteed return projections.",
      invSec1Title: "1. Executive Summary",
      invSec1Body:
        "PHANEAR is an independent business brand founded by Hanif Maulana Ibrohim to organize four complementary business initiatives—PHANEAR Clothing, Charnesia, Kompas PHANEAR, and PHANEAR TopUp—under coherent operational standards. The ecosystem is engineered to balance fast-cycle digital initiatives with real-sector commodity and consumer goods trade.",
      invSec2Title: "2. Market Problem & Strategic Solution",
      probLabel: "THE PROBLEM",
      probText:
        "Early-stage micro-ventures frequently fail due to fragmented branding, informal record-keeping, premature overhead expenses, and lack of clear contractual boundaries with suppliers or backers.",
      solLabel: "THE PHANEAR APPROACH",
      solText:
        "Shared digital infrastructure, standardized spreadsheet cost tracking, stage-gated product validation prior to inventory commitment, and legally grounded written agreements for every external collaboration.",
      invSec3Title: "3. Revenue Architecture",
      revLi1:
        "Transactional Margin (PHANEAR TopUp & Clothing): Unit-level gross margin generated through direct retail and controlled pre-order batches.",
      revLi2:
        "B2B Trade Spread (Charnesia): Volume-based supply coordination between regional charcoal briquette producers and commercial buyers.",
      revLi3:
        "Editorial Sponsorship (Kompas PHANEAR): Curated content placements and long-term brand partnerships once readership milestones are established.",
      invSec4Title: "4. Capital & Collaboration Governance",
      invSec4Body:
        "Because all four units are currently in the development and validation stage, PHANEAR does not state arbitrary funding targets or company valuations. Capital or resource participation is evaluated strictly on a project-by-project basis with clear cost breakdowns, milestone-linked fund allocation, and formal written agreements reviewed under Indonesian civil and commercial law principles.",
      invFaqTitle: "5. Frequently Asked Questions (FAQ)",
      faq1Q: "Is PHANEAR currently a registered PT or holding company?",
      faq1A:
        "No. PHANEAR is currently operated as an independent business brand by its founder. Formal legal entity registration (such as PT Perorangan or PT) will be executed when commercial transaction volume or partner agreements require corporate incorporation.",
      faq2Q: "Are the four business units generating revenue today?",
      faq2A:
        "All four units are currently in structured development and market preparation. PHANEAR maintains a strict policy of not claiming active revenue or customer metrics until verifiable transaction records are established.",
      faq3Q: "How can an investor or strategic partner participate?",
      faq3A:
        "Partners may engage as production suppliers, distribution channels, or project-specific capital backers through written cooperation agreements (Perjanjian Kerja Sama) scoped to a single venture and documented budget.",
      faq4Q: "Where can I review the company overview offline?",
      faq4A:
        "Visit the Documents & Media Kit page to generate a clean, print-ready Executive Company Brief (PDF) containing the ecosystem architecture and founder credentials.",

      partKicker: "STRATEGIC PARTNERSHIP",
      partHeading: "Structured collaboration<br><em>built on clear terms.</em>",
      partLead:
        "Prepare a formal partnership inquiry for supply chains, distribution, media sponsorship, or project-level co-investment.",
      formTitle: "Partnership Proposal Builder",
      formSub:
        "Complete the fields below to format a structured inquiry ready to send via your email client or copy directly.",
      lblName: "Full Name / Contact Person *",
      lblOrg: "Company / Organization (Optional)",
      lblUnit: "Target Initiative *",
      lblType: "Collaboration Model *",
      lblSummary: "Proposal Scope & Value Proposition *",
      btnSendMail: "Open in Email Client",
      btnCopyDraft: "Copy Formatted Proposal",
      sideStepLabel: "ENGAGEMENT WORKFLOW",
      step1: "Initial Brief: Submit your role, target unit, and scope via this form or email.",
      step2: "Verification: Mutual review of operational capacity, sample quality, or budget scope.",
      step3: "Written Agreement: Formalize rights, obligations, and deliverables in a written contract prior to execution.",
      sideContactLabel: "DIRECT CONTACT",
      sidePrivacyNote:
        "No personal data is stored on this static website; your input is processed locally in your browser.",

      docKicker: "DOCUMENTS & MEDIA KIT",
      docHeading: "Executive brief &<br><em>brand assets.</em>",
      docLead:
        "Official company profile sheet, brand identity specifications, and print-ready executive summary for prospective partners.",
      btnPrintBrief: "Print / Save Executive Brief (PDF)",
      btnDownloadLogo: "Download Vector Mark (SVG)",

      govKicker: "BUSINESS GOVERNANCE",
      govHeading: "Brand governance &<br><em>legal transparency.</em>",
      govLead:
        "How PHANEAR defines its organizational status, venture separation, and verification standards.",
      gov1Title: "1. Independent Brand Status",
      gov1Body:
        "PHANEAR is an independent business brand and shared digital architecture managed by Hanif Maulana Ibrohim. The use of the PHANEAR name on this website does not constitute or represent a registered holding company (Perseroan Terbatas / holding entity), partnership firm, or separate legal entity.",
      gov2Title: "2. Venture Separation & Terminology",
      gov2Body:
        "Terms such as “business ecosystem”, “portfolio”, “venture”, or “unit” describe functional business lines—PHANEAR Clothing, Charnesia, Kompas PHANEAR, and PHANEAR TopUp. Each initiative maintains distinct market positioning and operational workflows, and will be registered under appropriate Indonesian legal entities as commercial operations scale.",
      gov3Title: "3. Anti-Overclaim & Verification Policy",
      gov3Body:
        "PHANEAR enforces a strict factual communication policy: operational statuses, product specifications, and partnership terms must reflect verified reality. Prospective suppliers, buyers, and collaborators are encouraged to request written specifications and execute formal agreements before any financial or inventory commitment.",
      gov4Title: "4. Official Channels & Contact",
      gov4Body:
        "Official correspondence is conducted exclusively through squerd8@gmail.com and domains ending in phanear.my.id. Any external representation claiming affiliation with PHANEAR without written confirmation should be treated as unauthorized.",
      govNotice:
        "This governance statement provides organizational transparency and does not constitute a formal legal opinion or corporate registry filing.",

      privKicker: "PRIVACY POLICY",
      privHeading: "Privacy <em>policy.</em>",
      privLead:
        "How PHANEAR handles technical logs, local browser preferences, and business correspondence.",
      termKicker: "TERMS OF USE",
      termHeading: "Terms <em>of use.</em>",
      termLead:
        "Conditions governing access to PHANEAR corporate information and digital properties."
    },

    id: {
      skip: "Langsung ke konten",
      navPortfolio: "Portofolio",
      navInvestor: "Investor & Strategi",
      navPartnership: "Kemitraan",
      navDocuments: "Dokumen",
      navGovernance: "Tata Kelola",
      homeLink: "Beranda",
      governanceLink: "Tata Kelola",
      privacyLink: "Privasi",
      termsLink: "Ketentuan",
      backTop: "Kembali ke atas ↑",
      backHome: "← Kembali ke Beranda PHANEAR",
      rights: "Hak cipta dilindungi.",
      legalShort:
        "PHANEAR adalah brand bisnis independen yang beroperasi di Indonesia. Inisiatif di dalamnya tidak direpresentasikan sebagai perusahaan holding terdaftar maupun badan hukum terpisah kecuali telah didirikan dan didokumentasikan secara resmi.",
      statusDev: "Tahap Pengembangan",
      visitMicrosite: "Kunjungi microsite unit ↗",
      openPartnerForm: "Buka formulir pengajuan kemitraan",
      linkDocuments: "Akses ringkasan perusahaan ↗",
      linkGovernance: "Tinjau tata kelola brand ↗",

      heroEyebrow: "Brand bisnis independen",
      heroLine1: "Satu brand.",
      heroLine2: "Beragam inisiatif.",
      heroDescription:
        "PHANEAR mengoordinasikan empat inisiatif bisnis lintas sektor di bawah satu identitas terpadu, dokumentasi terstruktur, dan tata kelola operasional yang disiplin.",
      ctaInvestor: "Ringkasan investor & strategi",
      ctaPartner: "Ajukan kerja sama →",
      heroFootnote: "Pelaporan tahap transparan. Tanpa klaim berlebihan.",
      aboutKicker: "Identitas & struktur korporat",
      aboutHeading: "Dibangun atas kejelasan.<br><em>Dikelola dengan disiplin.</em>",
      aboutLead:
        "PHANEAR berperan sebagai brand payung independen yang menghubungkan empat inisiatif berbeda di bidang perdagangan fisik, pakaian, media digital, dan produk digital.",
      aboutBody:
        "Alih-alih mengklaim status holding berbadan hukum sebelum waktunya, PHANEAR beroperasi secara transparan sebagai arsitektur brand yang dipimpin langsung oleh founder. Setiap inisiatif memiliki subdomain, fokus pasar, dan tahapan validasi tersendiri dengan standar dokumentasi serta komunikasi mitra yang seragam.",
      principleOne: "Transparansi tahap secara faktual",
      principleTwo: "Perjanjian mitra terdokumentasi",
      principleThree: "Eksekusi sektoral modular",
      venturesKicker: "Portofolio bisnis",
      venturesHeading: "Empat unit bisnis.<br><em>Microsite terdedikasi.</em>",
      venturesAside:
        "Setiap unit dirancang pada subdomain terpisah dengan status operasional transparan dan mekanisme monetisasi yang jelas.",
      apparelCategory: "PAKAIAN & IDENTITAS VISUAL",
      apparelDesc:
        "Lini pakaian harian kontemporer yang berfokus pada identitas visual bersih, validasi produksi batch kecil, dan distribusi langsung ke konsumen.",
      apparelModel: "Model: Penjualan ritel langsung & pre-order",
      tradeCategory: "PERDAGANGAN & ENERGI BIOMASSA",
      tradeDesc:
        "Inisiatif perdagangan komoditas yang menghubungkan sumber daya biomassa lokal—khususnya briket arang dan turunannya—dengan sektor horeca dan pembeli B2B.",
      tradeModel: "Model: Distribusi grosir B2B & koordinasi pasokan",
      mediaCategory: "MEDIA DIGITAL & EDITORIAL",
      mediaDesc:
        "Publikasi digital terkurasi yang membahas operasional bisnis, kebijakan publik, literasi hukum, dan wawasan ekonomi praktis bagi pembaca Indonesia.",
      mediaModel: "Model: Sponsorship editorial & pembaca digital",
      digitalCategory: "PRODUK DIGITAL",
      digitalDesc:
        "Layanan distribusi digital untuk voucher gim, pulsa prabayar, dan token utilitas dengan harga transparan serta alur pemenuhan yang andal.",
      digitalModel: "Model: Margin transaksi produk digital",
      ventureNote:
        "Keterbukaan status: Keempat unit saat ini berada pada tahap pengembangan terstruktur dan persiapan pasar. Tidak ada klaim pendapatan aktif maupun jumlah pelanggan sebelum tercatat transaksi terverifikasi.",
      viewPortfolioDetail: "Lihat matriks portofolio lengkap",
      directionKicker: "Tesis strategis & kesiapan mitra",
      visionQuote:
        "Kredibilitas dimulai dari pelaporan yang jujur, ekonomi unit yang jelas, dan perjanjian yang dapat ditegakkan.",
      thesisLabel: "TESIS EKOSISTEM",
      thesisText:
        "Memadukan infrastruktur digital berbiaya rendah dengan perdagangan sektor riil dan produk konsumen, memvalidasi tiap unit sebelum memperbesar komitmen modal.",
      collabLabel: "PENDEKATAN KEMITRAAN",
      collabText:
        "Terbuka bagi aliansi pemasok, mitra distribusi, dan kerja sama pembiayaan berbasis proyek yang diatur kontrak tertulis menurut hukum Indonesia.",
      openInvestorHub: "Buka Pusat Investor & Strategi",
      founderKicker: "Founder & rekam jejak terverifikasi",
      founderRole: "Founder PHANEAR · Indonesia",
      credEduLabel: "PENDIDIKAN",
      credEduVal: "S1 Ilmu Hukum (Sedang Berjalan) — Universitas Terbuka",
      credSkillLabel: "KOMPETENSI INTI",
      credSkillVal:
        "Administrasi, Dokumentasi & Pengolahan Data (Microsoft Word & Excel)",
      credFocusLabel: "PENGEMBANGAN MANDIRI",
      credFocusVal: "Arsitektur Web & Keamanan Aplikasi",
      founderBio:
        "Hanif Maulana Ibrohim memimpin arsitektur brand, perencanaan operasional, dan dokumentasi mitra PHANEAR. Saat ini ia menempuh studi sarjana S1 Ilmu Hukum di Universitas Terbuka, membawa pemahaman dasar hukum ke dalam penyusunan struktur usaha dan perjanjian kerja sama.",
      founderBio2:
        "Latar belakang praktisnya mencakup pengalaman kerja operasional dan administrasi di lingkungan manufaktur, logistik, dan layanan kuliner—tepatnya di PT Yixin Maju Indonesia, PT Presindo Central Brebes, CV. Perdana Pratama, dan RM. Ciganea 260B—disertai penguasaan dokumentasi terstruktur dan analisis spreadsheet (Microsoft Word dan Excel). Di samping operasional bisnis, ia aktif mendalami pengembangan web dan keamanan aplikasi secara mandiri.",
      founderQuote:
        "“Bangun di atas fakta yang dapat diverifikasi, dokumentasikan setiap komitmen, dan raih kepercayaan lewat eksekusi yang disiplin.”",
      pillarsKicker: "Navigasi ekosistem",
      pillarsHeading: "Pusat informasi<br><em>korporat PHANEAR.</em>",
      pillarsAside:
        "Akses langsung ke dokumentasi perusahaan, pengajuan kemitraan, pengungkapan tata kelola, dan kebijakan hukum.",
      cardInvestorTitle: "Hubungan Investor",
      cardInvestorText:
        "Ringkasan eksekutif, kecocokan solusi pasar, model pendapatan, tata kelola modal, dan FAQ calon mitra.",
      cardPartnerTitle: "Meja Kemitraan",
      cardPartnerText:
        "Formulir pengajuan terstruktur bagi pemasok, distributor, kolaborator media, dan mitra investasi proyek.",
      cardDocsTitle: "Dokumen & Media Kit",
      cardDocsText:
        "Lembar profil perusahaan siap cetak PDF, aset logo vektor resmi, dan panduan komunikasi standar.",
      cardGovTitle: "Tata Kelola Brand",
      cardGovText:
        "Pengungkapan transparan mengenai status brand independen PHANEAR, batasan hukum, dan standar verifikasi.",
      contactKicker: "Korespondensi langsung",
      contactHeading: "Mulai dialog bisnis<br><em>yang terukur.</em>",
      contactText:
        "Untuk penjajakan kemitraan strategis, penawaran pemasok, atau pertanyaan uji tuntas mengenai inisiatif PHANEAR, hubungi melalui email resmi atau meja kemitraan.",
      copyEmail: "Salin alamat email resmi",
      emailNote: "Korespondensi email resmi ditangani langsung oleh founder.",
      footerTagline: "Satu brand. Beragam inisiatif.",

      portKicker: "PORTOFOLIO BISNIS",
      portHeading: "Ruang lingkup operasional &<br><em>arsitektur unit bisnis.</em>",
      portLead:
        "Gambaran transparan setiap unit bisnis PHANEAR, segmen pasar sasaran, mekanisme pendapatan, dan tahap pengembangan saat ini.",
      portNotice:
        "Standar Transparansi: Status operasional di bawah ini mencerminkan kondisi persiapan aktual. PHANEAR tidak melaporkan volume penjualan, jumlah pelanggan, maupun traksi komersial yang belum terdokumentasi.",
      thUnit: "Unit Bisnis",
      thSector: "Sektor & Penawaran",
      thTarget: "Target Pasar",
      thRevenue: "Mekanisme Pendapatan",
      thStatus: "Status Saat Ini",
      thMicrosite: "Subdomain",
      row1Sector: "Pakaian & busana harian",
      row1Target: "Dewasa muda & pembeli gaya minimalis",
      row1Rev: "Margin penjualan ritel langsung & batch pre-order",
      row2Sector: "Briket arang & produk energi biomassa",
      row2Target: "Horeca, pelaku usaha grill & pembeli grosir B2B",
      row2Rev: "Margin distribusi grosir B2B & koordinasi pasokan",
      row3Sector: "Media digital terkurasi & analisis bisnis/kebijakan",
      row3Target: "Profesional, mahasiswa & pembaca umum",
      row3Rev: "Penempatan sponsor editorial & kemitraan brand",
      row4Sector: "Voucher gim, pulsa seluler & produk digital",
      row4Target: "Pemain gim ritel & konsumen digital harian",
      row4Rev: "Selisih harga ritel per transaksi",
      p1Body:
        "Berfokus pada perancangan dan distribusi pakaian esensial dengan identitas visual konsisten. Prioritas saat ini mencakup pengujian sampel vendor, verifikasi kualitas bahan, dan produksi batch terukur untuk menghindari risiko penumpukan stok.",
      p1Li1: "Kebutuhan Kemitraan: Mitra konveksi yang andal dan pemasok kain berkualitas.",
      p1Li2: "Gerbang Validasi: Kualitas sampel terverifikasi dan lembar perhitungan HPP sebelum peluncuran katalog publik.",
      p2Body:
        "Berada di sektor perdagangan energi biomassa dan briket arang. Dirancang untuk menghubungkan kapasitas produksi daerah dengan pembeli komersial domestik melalui lembar spesifikasi terstandar.",
      p2Li1: "Kebutuhan Kemitraan: Bengkel produksi dengan standar kadar abu dan nilai kalori konsisten, serta pembeli komersial.",
      p2Li2: "Gerbang Validasi: Audit keandalan rantai pasok dan uji sampel sebelum kontrak pasokan mengikat.",
      p3Body:
        "Platform media digital independen yang menekankan ulasan terstruktur mengenai fundamental bisnis, literasi hukum, dan perkembangan ekonomi tanpa sensasi judul clickbait.",
      p3Li1: "Kebutuhan Kemitraan: Penulis kontributor, penelaah materi, dan sponsor brand yang selaras.",
      p3Li2: "Gerbang Validasi: Pedoman gaya editorial dan jadwal terbit yang konsisten.",
      p4Body:
        "Etalase produk digital yang dirancang untuk pengiriman cepat voucher gim, paket data seluler, dan utilitas prabayar melalui integrasi API distributor terpercaya.",
      p4Li1: "Kebutuhan Kemitraan: Penyedia aggregator digital / H2H utama dengan uptime tinggi dan harga grosir kompetitif.",
      p4Li2: "Gerbang Validasi: Rekonsiliasi pembayaran menyeluruh dan SOP layanan pelanggan.",
      portCtaTitle: "Tertarik berkolaborasi pada unit tertentu?",
      portCtaText:
        "Kirimkan pengajuan terstruktur yang menjelaskan peran Anda sebagai pemasok, distributor, atau mitra proyek.",

      invKicker: "HUBUNGAN INVESTOR & KEMITRAAN",
      invHeading: "Membangun usaha dengan disiplin.<br><em>Kolaborasi yang transparan.</em>",
      invLead:
        "Ringkasan eksekutif mengenai tesis strategis PHANEAR, arsitektur pendapatan, pengendalian risiko, dan kerangka kerja sama bagi calon mitra.",
      invDisclaimer:
        "Pengungkapan Regulasi & Keuangan: Halaman ini merupakan ringkasan informasi bisnis, bukan penawaran efek publik maupun ajakan investasi tanpa dasar. PHANEAR tidak memublikasikan valuasi spekulatif, angka traksi fiktif, maupun janji imbal hasil.",
      invSec1Title: "1. Ringkasan Eksekutif",
      invSec1Body:
        "PHANEAR adalah brand bisnis independen yang didirikan oleh Hanif Maulana Ibrohim untuk mengorganisasi empat inisiatif bisnis yang saling melengkapi—PHANEAR Clothing, Charnesia, Kompas PHANEAR, dan PHANEAR TopUp—di bawah standar operasional yang koheren.",
      invSec2Title: "2. Masalah Pasar & Solusi Strategis",
      probLabel: "PERMASALAHAN",
      probText:
        "Usaha tahap awal sering tersendat akibat identitas brand yang terpecah, pencatatan keuangan informal, biaya tetap yang terlalu dini, serta ketiadaan batas kontraktual yang jelas dengan pemasok maupun pendukung.",
      solLabel: "PENDEKATAN PHANEAR",
      solText:
        "Infrastruktur digital bersama, pencatatan biaya terstandar berbasis spreadsheet, validasi produk bertahap sebelum komitmen inventaris, serta perjanjian tertulis berlandaskan hukum untuk setiap kolaborasi eksternal.",
      invSec3Title: "3. Arsitektur Pendapatan",
      revLi1:
        "Margin Transaksional (PHANEAR TopUp & Clothing): Margin kotor per unit yang dihasilkan melalui penjualan ritel langsung dan batch pre-order terkontrol.",
      revLi2:
        "Selisih Perdagangan B2B (Charnesia): Koordinasi pasokan berbasis volume antara produsen briket arang regional dan pembeli komersial.",
      revLi3:
        "Sponsorship Editorial (Kompas PHANEAR): Penempatan konten terkurasi dan kemitraan brand jangka panjang setelah basis pembaca terbentuk.",
      invSec4Title: "4. Tata Kelola Modal & Kolaborasi",
      invSec4Body:
        "Karena keempat unit masih berada pada tahap pengembangan dan validasi, PHANEAR tidak mencantumkan target nominal pendanaan maupun valuasi perusahaan tanpa dasar. Partisipasi modal atau sumber daya dievaluasi secara ketat per proyek dengan rincian anggaran jelas dan perjanjian tertulis menurut hukum perdata serta dagang Indonesia.",
      invFaqTitle: "5. Pertanyaan yang Sering Diajukan (FAQ)",
      faq1Q: "Apakah PHANEAR saat ini sudah berbentuk PT atau perusahaan holding terdaftar?",
      faq1A:
        "Belum. PHANEAR saat ini dijalankan sebagai brand bisnis independen oleh founder. Pendaftaran badan hukum formal (seperti PT Perorangan atau PT) akan dilakukan ketika volume transaksi komersial atau perjanjian mitra mensyaratkan pendirian badan hukum.",
      faq2Q: "Apakah keempat unit bisnis sudah menghasilkan pendapatan saat ini?",
      faq2A:
        "Keempat unit saat ini sedang dalam pengembangan terstruktur dan persiapan pasar. PHANEAR memegang kebijakan ketat untuk tidak mengklaim pendapatan aktif maupun metrik pelanggan sebelum bukti transaksi terverifikasi.",
      faq3Q: "Bagaimana calon investor atau mitra strategis dapat berpartisipasi?",
      faq3A:
        "Mitra dapat terlibat sebagai pemasok produksi, saluran distribusi, atau pendukung modal khusus proyek melalui Perjanjian Kerja Sama (PKS) tertulis yang terbatas pada satu unit dan anggaran terdokumentasi.",
      faq4Q: "Di mana saya dapat mengunduh ringkasan profil perusahaan?",
      faq4A:
        "Kunjungi halaman Dokumen & Media Kit untuk mencetak atau menyimpan Ringkasan Eksekutif Perusahaan (PDF) yang memuat arsitektur ekosistem dan profil founder.",

      partKicker: "KEMITRAAN STRATEGIS",
      partHeading: "Kolaborasi terstruktur<br><em>di atas ketentuan yang jelas.</em>",
      partLead:
        "Susun pengajuan kerja sama resmi untuk rantai pasok, distribusi, sponsorship media, atau kerja sama pembiayaan tingkat proyek.",
      formTitle: "Penyusun Draf Proposal Kemitraan",
      formSub:
        "Lengkapi kolom di bawah ini untuk memformat pengajuan terstruktur yang siap dikirim melalui aplikasi email atau disalin langsung.",
      lblName: "Nama Lengkap / PIC *",
      lblOrg: "Perusahaan / Organisasi (Opsional)",
      lblUnit: "Inisiatif Tujuan *",
      lblType: "Model Kolaborasi *",
      lblSummary: "Ruang Lingkup Proposal & Nilai Tambah *",
      btnSendMail: "Buka di Aplikasi Email",
      btnCopyDraft: "Salin Draf Proposal",
      sideStepLabel: "ALUR KERJA SAMA",
      step1: "Pengajuan Awal: Kirim peran, unit tujuan, dan ruang lingkup melalui formulir ini atau email.",
      step2: "Verifikasi: Peninjauan bersama atas kapasitas operasional, kualitas sampel, atau rincian anggaran.",
      step3: "Perjanjian Tertulis: Menuangkan hak, kewajiban, dan target kerja ke dalam kontrak tertulis sebelum eksekusi.",
      sideContactLabel: "KONTAK LANGSUNG",
      sidePrivacyNote:
        "Tidak ada data pribadi yang disimpan di situs statis ini; masukan Anda diproses secara lokal di browser Anda.",

      docKicker: "DOKUMEN & MEDIA KIT",
      docHeading: "Ringkasan eksekutif &<br><em>aset identitas brand.</em>",
      docLead:
        "Lembar profil resmi perusahaan, spesifikasi identitas visual, dan ringkasan eksekutif siap cetak bagi calon mitra.",
      btnPrintBrief: "Cetak / Simpan Ringkasan Eksekutif (PDF)",
      btnDownloadLogo: "Unduh Logo Vektor (SVG)",

      govKicker: "TATA KELOLA BISNIS",
      govHeading: "Tata kelola brand &<br><em>transparansi hukum.</em>",
      govLead:
        "Bagaimana PHANEAR mendefinisikan status organisasi, pemisahan unit usaha, dan standar verifikasi.",
      gov1Title: "1. Status Brand Independen",
      gov1Body:
        "PHANEAR adalah brand bisnis independen dan arsitektur digital bersama yang dikelola oleh Hanif Maulana Ibrohim. Penggunaan nama PHANEAR pada situs ini tidak merupakan maupun merepresentasikan perusahaan holding terdaftar (PT holding), firma persekutuan, atau badan hukum terpisah.",
      gov2Title: "2. Pemisahan Unit & Terminologi",
      gov2Body:
        "Istilah seperti “ekosistem bisnis”, “portofolio”, “inisiatif”, atau “unit” menggambarkan lini bisnis fungsional—PHANEAR Clothing, Charnesia, Kompas PHANEAR, dan PHANEAR TopUp. Setiap inisiatif menjaga posisi pasar tersendiri dan akan didaftarkan di bawah badan hukum Indonesia yang sesuai seiring skala operasional.",
      gov3Title: "3. Kebijakan Anti-Klaim Berlebih & Verifikasi",
      gov3Body:
        "PHANEAR menerapkan kebijakan komunikasi faktual yang ketat: status operasional, spesifikasi produk, dan ketentuan kemitraan harus mencerminkan kondisi terverifikasi. Calon pemasok, pembeli, dan mitra dianjurkan meminta spesifikasi tertulis serta menandatangani perjanjian resmi sebelum komitmen dana atau barang.",
      gov4Title: "4. Kanal Resmi & Kontak",
      gov4Body:
        "Korespondensi resmi hanya dilakukan melalui squerd8@gmail.com dan domain berakhiran phanear.my.id. Segala bentuk representasi pihak luar yang mengatasnamakan PHANEAR tanpa konfirmasi tertulis dinyatakan tidak sah.",
      govNotice:
        "Pernyataan tata kelola ini disusun untuk keterbukaan informasi organisasi dan bukan merupakan opini hukum formal maupun akta pendaftaran perusahaan.",

      privKicker: "KEBIJAKAN PRIVASI",
      privHeading: "Kebijakan <em>privasi.</em>",
      privLead:
        "Bagaimana PHANEAR mengelola log teknis, preferensi lokal browser, dan korespondensi bisnis.",
      termKicker: "KETENTUAN PENGGUNAAN",
      termHeading: "Ketentuan <em>penggunaan.</em>",
      termLead:
        "Syarat dan ketentuan yang mengatur akses terhadap informasi korporat dan properti digital PHANEAR."
    }
  };

  const toast = document.querySelector("[data-toast]");
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3200);
  };

  let currentLang = "en";
  try {
    const saved = localStorage.getItem("phanear-language");
    if (saved === "id" || saved === "en") currentLang = saved;
  } catch {
    currentLang = "en";
  }

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-language-toggle]").forEach((btn) => {
      btn.textContent = lang === "en" ? "ID" : "EN";
      btn.setAttribute("aria-label", lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English");
    });

    try {
      localStorage.setItem("phanear-language", lang);
    } catch {
      // Ignore storage restriction
    }
  };

  applyLanguage(currentLang);

  document.querySelectorAll("[data-language-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "id" : "en";
      applyLanguage(currentLang);
      showToast(currentLang === "id" ? "Bahasa diubah ke Bahasa Indonesia." : "Language switched to English.");
    });
  });

  // Mobile Menu
  const menuBtn = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  // Copy Email
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email") || "squerd8@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(currentLang === "id" ? "Email resmi disalin: " + email : "Official email copied: " + email);
      } catch {
        showToast(email);
      }
    });
  });

  // Partnership Proposal Builder
  const partnerForm = document.getElementById("partnership-form");
  const copyProposalBtn = document.getElementById("copy-proposal-btn");

  const buildProposalText = () => {
    const name = (document.getElementById("partner-name")?.value || "").trim();
    const org = (document.getElementById("partner-org")?.value || "").trim();
    const unit = document.getElementById("partner-unit")?.value || "";
    const type = document.getElementById("partner-type")?.value || "";
    const summary = (document.getElementById("partner-summary")?.value || "").trim();
    return {
      name,
      unit,
      type,
      summary,
      formatted:
        `PHANEAR Strategic Partnership Inquiry
` +
        `-------------------------------------
` +
        `Contact Person : ${name}
` +
        `Organization   : ${org || "Independent / Not specified"}
` +
        `Target Unit    : ${unit}
` +
        `Model          : ${type}

` +
        `Proposal Scope:
${summary}
`
    };
  };

  if (partnerForm) {
    partnerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = buildProposalText();
      if (!data.name || !data.summary) {
        showToast(currentLang === "id" ? "Mohon isi nama dan ruang lingkup proposal." : "Please complete your name and proposal scope.");
        return;
      }
      const subject = `[PHANEAR Partnership] ${data.unit} — ${data.type}`;
      window.location.href = `mailto:squerd8@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.formatted)}`;
    });
  }

  if (copyProposalBtn) {
    copyProposalBtn.addEventListener("click", async () => {
      const data = buildProposalText();
      if (!data.name || !data.summary) {
        showToast(currentLang === "id" ? "Mohon isi nama dan ruang lingkup proposal terlebih dahulu." : "Please complete your name and proposal scope first.");
        return;
      }
      try {
        await navigator.clipboard.writeText(data.formatted);
        showToast(currentLang === "id" ? "Draf proposal berhasil disalin ke clipboard." : "Formatted proposal copied to clipboard.");
      } catch {
        showToast(currentLang === "id" ? "Gagal menyalin otomatis." : "Unable to copy automatically.");
      }
    });
  }

  // Print Executive Brief
  const printBtn = document.getElementById("print-brief-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // Dynamic Year
  const year = String(new Date().getFullYear());
  const curYear = document.getElementById("current-year");
  if (curYear) curYear.textContent = year;
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = year;
  });
})();
