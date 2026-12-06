(() => {
  "use strict";

  // Jika ingin mengarahkan unduhan ke link eksternal (misal MediaFire), cukup ganti field `downloadUrl` di rilis terkait.
  const RELEASES = [
    {
      version: "1.0.3",
      tag: "Terbaru",
      date: "6 Des 2026",
      size: "5.2 MB",
      minOs: "Android 10+",
      commit: "0000ba1",
      downloadUrl: "./releases/Vitro-v1.0.3.apk",
      fileName: "Vitro-v1.0.3.apk",
      sha256: "9ab55137bfe819f49b01faf464b44490f9149253695993829e8957566cc7f99c",
      summary:
        "Fitur In-App Update otomatis dengan pemberitahuan pembaruan, dock bawah responsif untuk semua ukuran layar HP, serta perbaikan menyeluruh bug buffering dan lag saat memutar video.",
      changes: [
        {
          kind: "feature",
          label: "Fitur Baru",
          text: "In-App Update bawaan: cek pembaruan otomatis saat aplikasi dibuka (plus menu Cek Pembaruan di Pengaturan), notifikasi Android saat rilis baru tersedia, unduh APK di dalam aplikasi dengan progress bar, verifikasi SHA-256 otomatis, dan langsung pasang tanpa buka browser.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Perombakan bilah navigasi dock bawah agar responsif di layar sempit (320dp hingga 360dp seperti OPPO A15), layar lebar/tablet (batas lebar maksimal 460dp), serta aman dari teks terpotong saat skala font sistem diperbesar.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Mengatasi video sering loading dan patah-patah meski koneksi cepat dengan chunk YouTube 8 MB berbasis parameter &range=, retry otomatis saat koneksi tersendat, jalur streaming tanpa disk cache OkHttp, dan buffer ExoPlayer 25 hingga 60 detik (32 MB).",
        },
        {
          kind: "optimization",
          label: "Optimasi",
          text: "Memprioritaskan codec hardware H.264 pada resolusi hingga 1080p di mode AUTO agar pemutaran mulus tanpa membebani CPU di HP kelas menengah dan Android 10.",
        },
      ],
    },
    {
      version: "1.0.2",
      tag: null,
      date: "6 Des 2026",
      size: "5.1 MB",
      minOs: "Android 10+",
      commit: "f6a71aa",
      downloadUrl: "./releases/Vitro-v1.0.2.apk",
      fileName: "Vitro-v1.0.2.apk",
      sha256: "dc2d2c528ff1d8539630ada679f0c5b97e98a9027d565f4262da032a967d2550",
      summary:
        "Isolasi proses login untuk perangkat Android 10 / RAM 3 GB (termasuk OPPO A15), sinkronisasi riwayat YouTube penuh hingga 1.000 video, halaman Riwayat Penuh terpisah, dan Backup & Import 1 klik.",
      changes: [
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Memindahkan login YouTube ke proses terisolasi (:login) dengan Safe Mode serta mematikan perekaman offscreen GraphicsLayer pada Android 10 dan 11 agar login tidak menyebabkan crash berulang di perangkat seperti OPPO A15 / ColorOS.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Menambahkan VitroCrashGuard untuk pemulihan otomatis jika terjadi crash saat pembukaan aplikasi sekaligus tombol Salin Log sekali ketuk.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Memperbaiki sinkronisasi akun YouTube agar menarik riwayat tontonan penuh hingga 25 halaman (~1.000 video) lengkap dengan dukungan renderer modern (lockupViewModel, Shorts) dan progres tontonan.",
        },
        {
          kind: "feature",
          label: "Fitur Baru",
          text: "Pratinjau riwayat ringkas (5 video terbaru) di tab Profile dengan halaman Riwayat Penuh terpisah yang dilengkapi pencarian langsung, filter (In Progress, Videos, Shorts), dan hapus per video.",
        },
        {
          kind: "feature",
          label: "Fitur Baru",
          text: "Manajer Backup & Import 1 klik dari Profile dan Pengaturan: simpan langsung ke Downloads/Vitro, bagikan file lewat Share Sheet, tempel dari clipboard, serta deteksi otomatis Vitro JSON (termasuk Custom Playlists), Google Takeout CSV/JSON, dan NewPipe JSON.",
        },
        {
          kind: "optimization",
          label: "Optimasi",
          text: "Inisialisasi lazy untuk ExoPlayer Shorts sehingga pemakaian RAM saat aplikasi dibuka jauh lebih hemat pada perangkat RAM 3 GB.",
        },
      ],
    },
    {
      version: "1.0.1",
      tag: null,
      date: "6 Des 2026",
      size: "5.1 MB",
      minOs: "Android 10+",
      commit: "0302793",
      downloadUrl: "./releases/Vitro-v1.0.1.apk",
      fileName: "Vitro-v1.0.1.apk",
      sha256: "49e064e68832f1067b1963b5c6bf8f5f723865a9cda1170855a2fa5027a04aac",
      summary:
        "Perbaikan stabilitas login YouTube di semua merek HP Android (Xiaomi, OPPO, Samsung, Vivo) dan penyesuaian perlindungan crash WebView.",
      changes: [
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Memperbaiki bug layar hitam dan aplikasi tertutup otomatis saat membuka halaman Login YouTube pada sebagian perangkat Android.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Menambahkan penanganan onRenderProcessGone dan pengecekan ketersediaan Android System WebView dengan tombol muat ulang serta pembaruan WebView.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Menambahkan fallback aman pada penyimpanan kredensial untuk firmware AndroidKeyStore OEM lawas.",
        },
        {
          kind: "optimization",
          label: "Optimasi",
          text: "Menjaga seluruh resource bahasa WebView agar tidak bentrok saat mode Release R8 dengan ukuran tetap di kisaran 4 hingga 5 MB.",
        },
      ],
    },
    {
      version: "1.0.0",
      tag: null,
      date: "6 Des 2026",
      size: "4.6 MB",
      minOs: "Android 10+",
      commit: "da578a1",
      downloadUrl: "./releases/Vitro-v1.0.1.apk",
      fileName: "Vitro-v1.0.1.apk",
      sha256: null,
      summary:
        "Rilis perdana versi Release R8: ukuran APK dipangkas dari 76 MB menjadi 4.6 MB, perbaikan deteksi sesi Login YouTube SPA, serta tab Shorts layar penuh.",
      changes: [
        {
          kind: "optimization",
          label: "Optimasi",
          text: "Aktivasi R8 minification, resource shrinking, dan compressed DEX: ukuran APK menyusut dari 76 MB menjadi 4.6 MB tanpa menghilangkan fitur.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Memperbaiki deteksi cookie login YouTube modern (SAPISID, __Secure-3PAPISID, SIDCC) dengan polling SPA otomatis dan pemblokiran redirect ke aplikasi YouTube eksternal.",
        },
        {
          kind: "feature",
          label: "Fitur Baru",
          text: "Tab Shorts vertikal layar penuh (VerticalPager) dengan feed FYP InnerTube, preloading halus, 2x hold-speed, komentar, unduh 1080p, dan sinkronisasi opsi Hide Shorts.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Beralih ke TextureView dengan gating onRenderedFirstFrame pada Shorts agar bebas glitch dan bebas flash frame video sebelumnya saat digulir.",
        },
        {
          kind: "optimization",
          label: "Optimasi",
          text: "Menghapus sisa izin SYSTEM_ALERT_WINDOW yang tidak terpakai dan menyetel allowBackup=false untuk keamanan sesi.",
        },
      ],
    },
    {
      version: "0.9.0-beta",
      tag: null,
      date: "5 Des 2026",
      size: "76 MB (Debug)",
      minOs: "Android 10+",
      commit: "1d97eac",
      downloadUrl: null,
      fileName: null,
      sha256: null,
      summary:
        "Pembaruan Pro Media Pack, perbaikan bahasa judul dan suara AI Dub, perbaikan subtitle Media3, serta perombakan halaman Pengaturan satu kolom.",
      changes: [
        {
          kind: "feature",
          label: "Fitur Baru",
          text: "Pro Media Pack: unduhan offline 1080p MP4 via MediaMuxer, Subtitle Styling Studio, Clean Screenshot, dan pengalih trek audio multi-bahasa.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Prioritas trek suara asli (Anti AI-Dub) dan penggunaan locale perangkat asli agar judul serta suara video Indonesia tidak berubah menjadi bahasa Inggris.",
        },
        {
          kind: "fix",
          label: "Perbaikan",
          text: "Memperbaiki runtime error subtitle Media3 1.4.1 melalui normalisasi URL VTT dan SubtitleExtractor.",
        },
        {
          kind: "feature",
          label: "Fitur Baru",
          text: "Miniplayer video langsung saat mencari video, gabungan feed terbaru di tab Subs, dan tombol Previous/Next lengkap pada notifikasi media.",
        },
      ],
    },
  ];

  const state = {
    filter: "all",
    expandedVersions: new Set([RELEASES[0].version]),
    theme: "dark",
  };

  const els = {
    html: document.documentElement,
    themeToggle: document.getElementById("theme-toggle"),
    themeLabel: document.getElementById("theme-toggle-label"),
    previewImg: document.getElementById("app-preview-img"),
    primaryDownload: document.getElementById("primary-download-btn"),
    factVersion: document.getElementById("fact-version"),
    factSize: document.getElementById("fact-size"),
    factDate: document.getElementById("fact-date"),
    factSha256: document.getElementById("fact-sha256"),
    copyShaBtn: document.getElementById("copy-sha-btn"),
    filterBtns: Array.from(document.querySelectorAll(".filter-btn")),
    releaseList: document.getElementById("release-list"),
    releaseStatus: document.getElementById("release-status"),
    installGuideBtn: document.getElementById("install-guide-btn"),
    installDialog: document.getElementById("install-dialog"),
    installDialogClose: document.getElementById("install-dialog-close"),
  };

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    els.html.setAttribute("data-theme", state.theme);
    els.themeLabel.textContent = state.theme === "dark" ? "Terang" : "Gelap";
    els.previewImg.src = state.theme === "dark" ? "./assets/preview-dark.png" : "./assets/preview-light.png";
    try {
      localStorage.setItem("vitro_web_theme", state.theme);
    } catch (_) {
      // Abaikan jika penyimpanan dibatasi browser
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("vitro_web_theme");
    } catch (_) {
      saved = null;
    }
    applyTheme(saved || "dark");
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
  }

  function hydrateHero() {
    const latest = RELEASES[0];
    if (!latest) return;
    els.primaryDownload.textContent = `Unduh Vitro v${latest.version} (APK)`;
    els.factVersion.textContent = latest.version;
    els.factSize.textContent = latest.size;
    els.factDate.textContent = latest.date;
    els.factSha256.textContent = latest.sha256 || "Tidak tersedia";
    if (latest.downloadUrl) {
      els.primaryDownload.href = latest.downloadUrl;
      if (latest.fileName) {
        els.primaryDownload.setAttribute("download", latest.fileName);
      }
    }
  }

  function initCopyHash() {
    let timer = null;
    els.copyShaBtn.addEventListener("click", async () => {
      const hash = RELEASES[0]?.sha256;
      if (!hash) return;
      try {
        await navigator.clipboard.writeText(hash);
        els.copyShaBtn.textContent = "Tersalin";
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(els.factSha256);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        els.copyShaBtn.textContent = "Dipilih";
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        els.copyShaBtn.textContent = "Salin Hash";
      }, 2000);
    });
  }

  function initDialog() {
    els.installGuideBtn.addEventListener("click", () => {
      if (typeof els.installDialog.showModal === "function") {
        els.installDialog.showModal();
      } else {
        els.installDialog.setAttribute("open", "");
      }
    });
    els.installDialogClose.addEventListener("click", () => {
      els.installDialog.close();
    });
    els.installDialog.addEventListener("click", (event) => {
      if (event.target === els.installDialog) {
        els.installDialog.close();
      }
    });
  }

  function renderReleases() {
    els.releaseList.innerHTML = "";
    const filtered = RELEASES.map((rel) => {
      const matchingChanges =
        state.filter === "all"
          ? rel.changes
          : rel.changes.filter((c) => c.kind === state.filter);
      return { ...rel, matchingChanges };
    }).filter((rel) => rel.matchingChanges.length > 0);

    if (filtered.length === 0) {
      els.releaseStatus.hidden = false;
      els.releaseStatus.textContent =
        "Belum ada catatan perubahan untuk kategori filter ini. Pilih kategori Semua untuk melihat seluruh riwayat versi.";
      return;
    }

    els.releaseStatus.hidden = true;

    filtered.forEach((rel) => {
      const isExpanded = state.expandedVersions.has(rel.version) || state.filter !== "all";
      const bodyId = `release-body-${rel.version.replace(/[^a-zA-Z0-9_-]/g, "")}`;

      const article = document.createElement("article");
      article.className = "release-entry";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "release-summary-btn";
      btn.setAttribute("aria-expanded", String(isExpanded));
      btn.setAttribute("aria-controls", bodyId);

      const left = document.createElement("div");
      left.className = "release-summary-left";

      const ver = document.createElement("span");
      ver.className = "release-version";
      ver.textContent = `v${rel.version}`;
      left.appendChild(ver);

      if (rel.tag) {
        const tag = document.createElement("span");
        tag.className = "release-status-label";
        tag.textContent = rel.tag;
        left.appendChild(tag);
      }

      const meta = document.createElement("span");
      meta.className = "release-meta";
      meta.textContent = `${rel.date} · ${rel.size}`;
      left.appendChild(meta);

      const chev = document.createElement("span");
      chev.className = "release-chevron";
      chev.textContent = isExpanded ? "Tutup" : "Detail";

      btn.appendChild(left);
      btn.appendChild(chev);

      const body = document.createElement("div");
      body.id = bodyId;
      body.className = "release-body";
      body.hidden = !isExpanded;

      const summary = document.createElement("p");
      summary.className = "release-note";
      summary.textContent = rel.summary;
      body.appendChild(summary);

      const ul = document.createElement("ul");
      ul.className = "change-items";

      rel.matchingChanges.forEach((item) => {
        const li = document.createElement("li");
        li.className = "change-item";

        const kind = document.createElement("span");
        kind.className = "change-kind";
        kind.textContent = item.label;

        const text = document.createElement("span");
        text.className = "change-text";
        text.textContent = item.text;

        li.appendChild(kind);
        li.appendChild(text);
        ul.appendChild(li);
      });
      body.appendChild(ul);

      const actions = document.createElement("div");
      actions.className = "release-actions";

      if (rel.downloadUrl) {
        const dl = document.createElement("a");
        dl.className = "release-download-link";
        dl.href = rel.downloadUrl;
        if (rel.fileName) dl.setAttribute("download", rel.fileName);
        dl.textContent = rel.version === RELEASES[0].version ? `Unduh v${rel.version}` : "Unduh Versi Terbaru";
        actions.appendChild(dl);
      } else {
        const archived = document.createElement("span");
        archived.className = "release-commit";
        archived.textContent = "Arsip debug (gunakan rilis terbaru)";
        actions.appendChild(archived);
      }

      const commit = document.createElement("span");
      commit.className = "release-commit";
      commit.textContent = `Build ${rel.commit}`;
      actions.appendChild(commit);

      body.appendChild(actions);

      btn.addEventListener("click", () => {
        const currentlyOpen = !body.hidden;
        if (currentlyOpen) {
          state.expandedVersions.delete(rel.version);
          body.hidden = true;
          btn.setAttribute("aria-expanded", "false");
          chev.textContent = "Detail";
        } else {
          state.expandedVersions.add(rel.version);
          body.hidden = false;
          btn.setAttribute("aria-expanded", "true");
          chev.textContent = "Tutup";
        }
      });

      article.appendChild(btn);
      article.appendChild(body);
      els.releaseList.appendChild(article);
    });
  }

  function initFilters() {
    els.filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        state.filter = filter;
        els.filterBtns.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-selected", String(active));
        });
        renderReleases();
      });
    });
  }

  function initReveal() {
    const targets = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    targets.forEach((el) => observer.observe(el));
  }

  initTheme();
  hydrateHero();
  initCopyHash();
  initDialog();
  initFilters();
  renderReleases();
  initReveal();
})();
