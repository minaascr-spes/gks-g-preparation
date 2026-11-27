(function () {
  "use strict";

  // ---------- storage helpers ----------
  function load(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  var $ = function (id) { return document.getElementById(id); };

  // ---------- countdown (estimasi: 12 Feb 2027 11:00 KST) ----------
  var target = new Date("2027-02-12T11:00:00+09:00").getTime();
  function tick() {
    var d = Math.max(0, target - Date.now());
    var s = Math.floor(d / 1000);
    $("cd-d").textContent = Math.floor(s / 86400);
    $("cd-h").textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
    $("cd-m").textContent = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    $("cd-s").textContent = String(s % 60).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);

  // ---------- roadmap ----------
  var road = [
    ["Des 2026", "Tentukan S2 atau S3, bidang riset, dan 3 kandidat universitas. Mulai riset profesor."],
    ["Des 2026 – Jan 2027", "Minta transkrip, ijazah/surat lulus, dan mulai proses legalisir/apostille. Hubungi 2 pemberi rekomendasi."],
    ["Jan 2027", "Tulis draf pertama Personal Statement &amp; Study Plan. Daftar akun Study in Korea. Siapkan TOPIK/IELTS/TOEFL jika ada."],
    ["Awal Feb 2027", "Panduan resmi terbit: cocokkan checklist, daftar universitas, dan batas tahap berkas."],
    ["Feb 2027", "Finalisasi form, unggah semua berkas, periksa ulang, kirim sebelum tenggat."],
    ["Mar 2027", "Latihan wawancara. Siapkan berkas asli bertanda tangan untuk tahap Kedutaan."]
  ];
  $("roadmap").innerHTML = road.map(function (r) {
    return "<li><b>" + r[0] + "</b><br>" + r[1] + "</li>";
  }).join("");

  // ---------- eligibility ----------
  $("elig").addEventListener("submit", function (e) {
    e.preventDefault();
    var out = $("elig-out"), items = [];
    var dob = new Date($("dob").value);
    var limit = new Date("1987-09-01");
    var ageOK = dob >= limit;
    items.push([ageOK, "Usia: " + (ageOK
      ? "perkiraan memenuhi batas di bawah 40 tahun pada Sep 2027 (lahir sejak 1 Sep 1987)."
      : "kemungkinan melewati batas usia (di bawah 40 tahun). Cek definisi resmi di panduan 2027.")]);

    var st = $("degstatus").value;
    var degOK = st !== "no";
    var need = $("level").value === "master" ? "S1" : "S2";
    items.push([degOK, "Pendidikan: " + (degOK
      ? "gelar " + need + " harus selesai paling lambat 31 Juli 2027."
      : "kamu perlu lulus " + need + " sebelum batas tersebut agar memenuhi syarat.")]);

    var gpa = parseFloat($("gpa").value), scale = parseFloat($("scale").value);
    var pct = (gpa / scale) * 100;
    var gpaOK = isFinite(pct) && pct >= 80;
    items.push([gpaOK, "IPK: sekitar " + (isFinite(pct) ? pct.toFixed(1) : "?") + "% dari skala. " + (gpaOK
      ? "Memenuhi ambang umum 80%."
      : "Di bawah ambang umum 80%. Peringkat 20% teratas di angkatan bisa menjadi alternatif; cek panduan resmi.")]);

    var natOK = $("nokorean").checked;
    items.push([natOK, "Kewarganegaraan: " + (natOK
      ? "pelamar dan orang tua bukan warga negara Korea Selatan."
      : "pelamar dan orang tua tidak boleh berkewarganegaraan Korea.")]);

    var all = items.every(function (i) { return i[0]; });
    out.hidden = false;
    out.innerHTML = '<p class="' + (all ? "ok" : "bad") + '">' +
      (all ? "Secara umum kamu tampak memenuhi syarat dasar." : "Ada poin yang perlu dicek lagi.") + "</p><ul>" +
      items.map(function (i) { return "<li>" + (i[0] ? "✓ " : "✗ ") + i[1] + "</li>"; }).join("") +
      "</ul><p class='muted'>Ini hanya estimasi, bukan keputusan resmi. Syarat lain: kesehatan, tidak pernah menerima beasiswa degree GKS sebelumnya, dan ketentuan khusus universitas.</p>";
  });

  // ---------- documents ----------
  var DOCS = [
    ["Formulir resmi", [
      ["app", "Application Form (Form 1)", "Formulir resmi NIIED, diisi online dan dicetak/ditandatangani asli untuk tahap Kedutaan."],
      ["ps", "Personal Statement (Form 2)", "Latar belakang, motivasi, dan rencana kontribusi."],
      ["sp", "Study Plan (Form 3)", "Rencana riset dan studi selama di Korea."],
      ["agree", "Pernyataan/persetujuan pelamar", "Jika diminta di panduan 2027."]
    ]],
    ["Sertifikat wajib", [
      ["deg", "Ijazah S1 (atau S2 untuk calon S3) / surat keterangan lulus", "Calon lulusan: surat keterangan akan lulus, lalu ijazah menyusul sesuai tenggat.", true],
      ["trans", "Transkrip nilai", "Dilengkapi konversi IPK jika skala tidak standar.", true],
      ["nat", "Bukti kewarganegaraan &amp; hubungan keluarga", "Untuk membuktikan pelamar dan orang tua bukan warga Korea. Format sesuai panduan.", true],
      ["rec", "Surat rekomendasi", "Dari dosen/atasan; minta lebih awal.", false],
      ["health", "Surat keterangan sehat", "Format sesuai panduan resmi, jika diminta.", false]
    ]],
    ["Pendukung (opsional)", [
      ["lang", "TOPIK / IELTS / TOEFL", "Nilai tambah, bukan selalu wajib.", false],
      ["award", "Sertifikat penghargaan, publikasi, pengalaman", "Pilih yang paling relevan.", false],
      ["pass", "Salinan paspor", "Jika diminta.", false],
      ["univ", "Materi tambahan universitas", "Misal portofolio atau surat dari profesor, sesuai syarat tiap kampus.", false]
    ]],
    ["Legalisasi &amp; terjemahan", [
      ["apo", "Apostille / konfirmasi konsuler untuk sertifikat wajib", "Umumnya diminta untuk tahap berkas NIIED. Mulai lebih awal.", false],
      ["tr", "Terjemahan tersumpah (bahasa selain Inggris/Korea)", "Dokumen berbahasa Indonesia biasanya perlu diterjemahkan.", false]
    ]]
  ];
  var checked = load("gks_docs", {});
  var total = 0;
  DOCS.forEach(function (g) { total += g[1].length; });

  function renderDocs() {
    var done = 0;
    var html = DOCS.map(function (g) {
      return '<div class="docgroup"><h3>' + g[0] + "</h3>" + g[1].map(function (d) {
        var on = !!checked[d[0]];
        if (on) done++;
        return '<label class="doc' + (on ? " done" : "") + '"><input type="checkbox" data-id="' + d[0] + '"' + (on ? " checked" : "") +
          '><span><span class="t">' + d[1] + "</span><small>" + d[2] + "</small></span></label>";
      }).join("") + "</div>";
    }).join("");
    $("doclist").innerHTML = html;
    var pct = total ? Math.round((done / total) * 100) : 0;
    $("doc-bar").style.width = pct + "%";
    $("doc-text").textContent = done + " / " + total;
    $("home-progress-bar").style.width = pct + "%";
    $("home-progress-text").textContent = pct + "%";
  }
  $("doclist").addEventListener("change", function (e) {
    var id = e.target.getAttribute("data-id");
    if (!id) return;
    checked[id] = e.target.checked;
    save("gks_docs", checked);
    renderDocs();
  });
  $("doc-reset").addEventListener("click", function () {
    if (confirm("Reset semua centang?")) { checked = {}; save("gks_docs", checked); renderDocs(); }
  });
  renderDocs();

  // ---------- draft editor ----------
  var drafts = load("gks_drafts", { ps: "", sp: "" });
  var cur = "ps";
  var ta = $("draft");
  function counts() {
    var t = ta.value.trim();
    $("wc").textContent = t ? t.split(/\s+/).length : 0;
    $("cc").textContent = ta.value.length;
  }
  ta.value = drafts[cur]; counts();
  $("draft-pick").addEventListener("change", function () {
    drafts[cur] = ta.value;
    cur = this.value;
    ta.value = drafts[cur] || "";
    counts();
  });
  ta.addEventListener("input", function () {
    drafts[cur] = ta.value; save("gks_drafts", drafts); counts();
  });
  $("draft-copy").addEventListener("click", function () {
    var b = this;
    function ok() { b.textContent = "Tersalin"; setTimeout(function () { b.textContent = "Salin"; }, 1200); }
    if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(ok); else { ta.select(); document.execCommand("copy"); ok(); }
  });

  // ---------- universities ----------
  var unis = load("gks_unis", [{ u: "", m: "", p: "" }]);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renderUnis() {
    $("uni").innerHTML = unis.map(function (r, i) {
      return '<div class="uni">' +
        '<input data-i="' + i + '" data-k="u" placeholder="Universitas" value="' + esc(r.u) + '">' +
        '<input data-i="' + i + '" data-k="m" placeholder="Jurusan / program" value="' + esc(r.m) + '">' +
        '<input data-i="' + i + '" data-k="p" placeholder="Calon profesor / lab" value="' + esc(r.p) + '">' +
        '<button class="btn ghost" data-del="' + i + '" type="button" aria-label="Hapus">×</button></div>';
    }).join("");
  }
  $("uni").addEventListener("input", function (e) {
    var i = e.target.getAttribute("data-i");
    if (i === null) return;
    unis[i][e.target.getAttribute("data-k")] = e.target.value;
    save("gks_unis", unis);
  });
  $("uni").addEventListener("click", function (e) {
    var d = e.target.getAttribute("data-del");
    if (d === null) return;
    unis.splice(+d, 1);
    if (!unis.length) unis.push({ u: "", m: "", p: "" });
    save("gks_unis", unis); renderUnis();
  });
  $("uni-add").addEventListener("click", function () {
    unis.push({ u: "", m: "", p: "" }); save("gks_unis", unis); renderUnis();
  });
  renderUnis();

  // ---------- interview flashcards ----------
  var QA = [
    ["Ceritakan tentang dirimu secara singkat.", "Struktur: latar belakang, pencapaian utama, tujuan studi. Maksimal 1–2 menit."],
    ["Mengapa kamu ingin kuliah di Korea?", "Hubungkan keunggulan riset/industri Korea di bidangmu dengan rencana risetmu. Hindari alasan generik."],
    ["Mengapa memilih universitas dan jurusan ini?", "Sebut profesor, lab, fasilitas, dan kecocokan topik. Tunjukkan kamu sudah riset."],
    ["Jelaskan rencana risetmu.", "Masalah, tujuan, metode, dampak. Siap menjelaskan untuk orang awam dan untuk ahli."],
    ["Apa tantangan terbesarmu dan bagaimana mengatasinya?", "Contoh nyata (STAR: situasi, tugas, aksi, hasil) yang menunjukkan ketahanan."],
    ["Apa rencanamu setelah lulus?", "Konkret: peran, institusi, dan kontribusi bagi Indonesia. Kaitkan dengan hubungan Indonesia–Korea."],
    ["Apa yang kamu tahu tentang budaya Korea?", "Tunjukkan rasa ingin tahu dan kesiapan beradaptasi, bukan sekadar K-pop. Sebut pengalaman nyata jika ada."],
    ["Bagaimana kamu menghadapi kendala bahasa?", "Rencana belajar bahasa Korea sejak sekarang, target TOPIK, dan kebiasaan belajar."],
    ["Bagaimana jika tidak lolos GKS?", "Tunjukkan rencana cadangan (beasiswa lain, kerja, riset) agar terlihat terarah."],
    ["Apa pertanyaanmu untuk kami?", "Siapkan 1–2 pertanyaan cerdas tentang program atau pengalaman alumni."]
  ];
  var idx = 0, shown = false;
  function card() {
    $("fq").textContent = QA[idx][0];
    $("fa").textContent = QA[idx][1];
    $("fa").hidden = !shown;
    $("fcount").textContent = (idx + 1) + " / " + QA.length;
  }
  $("flash").addEventListener("click", function () { shown = !shown; card(); });
  $("flash").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); shown = !shown; card(); } });
  $("fnext").addEventListener("click", function () { idx = (idx + 1) % QA.length; shown = false; card(); });
  $("fprev").addEventListener("click", function () { idx = (idx - 1 + QA.length) % QA.length; shown = false; card(); });
  $("fshuffle").addEventListener("click", function () {
    for (var i = QA.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = QA[i]; QA[i] = QA[j]; QA[j] = t; }
    idx = 0; shown = false; card();
  });
  card();

  // ---------- nav highlight ----------
  var links = Array.prototype.slice.call(document.querySelectorAll("#nav a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s) io.observe(s);
    });
  }
})();
