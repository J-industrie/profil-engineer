const $ = (s) => document.querySelector(s);
let bahasa = "id";
/* Teks Indonesia adalah kuncinya; {n} diganti nilai dari isi */
const t = (teks, isi = {}) =>
  ((bahasa === "en" && EN[teks]) || teks).replace(/\{(\w+)\}/g, (_, k) => isi[k]);
const angka = (n, min = 0, max = 3) =>
  n.toLocaleString(bahasa === "en" ? "en-GB" : "id-ID", { minimumFractionDigits: min, maximumFractionDigits: max });

function buat(tag, teks, kelas) {
  const el = document.createElement(tag);
  if (teks) el.textContent = teks;
  if (kelas) el.classList.add(kelas);
  return el;
}

/* ---------- Isi profil ---------- */
document.querySelectorAll("[data-isi]").forEach((el) => {
  el.textContent = PROFIL[el.dataset.isi];
});

PROFIL.bidang.forEach((b) => {
  const baris = buat("div");
  baris.append(buat("dt", b.label), ...b.isi.map((x) => buat("dd", x)));
  $("#daftar-bidang").append(baris);
});

if (PROFIL.foto) {
  const foto = buat("img");
  foto.src = PROFIL.foto;
  foto.alt = PROFIL.fotoKet;
  const ket = buat("figcaption");
  ket.append(buat("b", PROFIL.nama), buat("span", PROFIL.peran));
  const bingkai = buat("figure");
  bingkai.append(foto, ket);
  $("#jejak").before(bingkai);
}

PROFIL.riwayat.forEach((r) => {
  const li = buat("li");
  li.append(buat("h3", r.judul), buat("p", r.tempat), buat("p", r.ket, "tempat"));
  $("#jejak").append(li);
});

PROFIL.proyek.forEach((p) => {
  const item = buat("article", "", "item");
  const kiri = buat("div");
  kiri.append(buat("h3", p.judul), buat("p", p.tempat, "tempat"));
  const dl = buat("dl");
  [["Masalah", p.masalah], ["Tindakan", p.tindakan], ["Hasil", p.hasil]].forEach(([k, v]) => {
    const d = buat("div");
    d.append(buat("dt", k), buat("dd", v));
    dl.append(d);
  });
  if (p.tautan) {
    const a = buat("a", p.sumber);
    a.href = p.tautan;
    const dd = buat("dd");
    dd.append(a);
    dl.lastElementChild.append(dd);
  }
  item.append(kiri, dl);
  $("#daftar").append(item);
});
if (!PROFIL.proyek.length) document.querySelectorAll("#proyek, .ke-proyek").forEach((el) => el.remove());

PROFIL.kontak.filter((k) => k.tautan).forEach((k) => {
  const li = buat("li");
  const a = buat("a", k.teks);
  a.href = k.tautan;
  li.append(buat("span", k.jenis), a);
  $("#saluran").append(li);
});

/* ---------- Instalasi hidup ----------
   Tangki air setinggi 6 m. Tekanan dasar p = rho g h, flow keluar
   sebanding akar tinggi (Torricelli). Gema palsu hanya merusak radar. */
const TINGGI = 6;
const GEMA_PALSU = 97;
const slide = $("#level");
const diam = matchMedia("(prefers-reduced-motion: reduce)");
let nilai = +slide.value;
let laju = 0;
let gangguan = false;
let fase = 0;
let arus = 0;

const yDari = (v) => 545 - 3.3 * v;

function permukaan(y, tinggi, geser) {
  let d = `M260 570V${y}`;
  for (let x = 260; x <= 600; x += 10) {
    d += `L${x} ${(y + Math.sin(x / 38 + geser) * tinggi + Math.sin(x / 17 - geser * 1.3) * tinggi * 0.35).toFixed(1)}`;
  }
  return `${d}V570Z`;
}

function gambar() {
  const y = yDari(nilai);
  const tinggi = diam.matches ? 0 : 2.2 + Math.min(Math.abs(laju) * 9, 9);
  $("#ombak").setAttribute("d", permukaan(y, tinggi, fase));
  $("#ombak-belakang").setAttribute("d", permukaan(y - 4, tinggi * 1.2, -fase * 0.8 + 2));
  $("#pegangan").setAttribute("transform", `translate(588 ${y.toFixed(1)})`);

  const yGema = gangguan ? yDari(GEMA_PALSU) + 6 : y;
  const lebar = (yGema - 204) * 0.5;
  $("#sinyal").setAttribute("d", `M412 204h36L${448 + lebar} ${yGema}H${412 - lebar}Z`);
  $("#arus").setAttribute("stroke-dashoffset", (-arus).toFixed(1));
}

function tulis() {
  const terbaca = gangguan ? GEMA_PALSU : nilai;
  const flow = 40 * Math.sqrt(nilai / 100);
  const mbar = 98.1 * TINGGI * (nilai / 100);
  $("#lcd-l").textContent = angka(terbaca, 1, 1);
  $("#lcd-p").textContent = angka(mbar, 0, 0);
  $("#lcd-f").textContent = angka(flow, 1, 1);
  $("#nilai-l").textContent = `${angka(terbaca, 1, 1)} %`;
  $("#nilai-p").textContent = `${angka(mbar, 0, 0)} mbar`;
  $("#nilai-f").textContent = `${angka(flow, 1, 1)} m³/h`;
  $("#ma").textContent = `${angka(4 + 0.16 * terbaca, 2, 2)} mA`;
  $("#setara").textContent = t("setara level {n}%", { n: Math.round(nilai) });
  slide.setAttribute("aria-valuetext", t("Level {n} persen", { n: Math.round(nilai) }));
}

let berjalan = false;
let terlihat = true;
let lalu = 0;
function detak(t) {
  if (!terlihat || diam.matches) { berjalan = false; return; }
  const dt = Math.min((t - lalu) / 16.7, 3);
  lalu = t;
  laju += ((+slide.value - nilai) * 0.03 - laju * 0.2) * dt;
  const maju = laju * dt;
  nilai = Math.min(96, Math.max(0, nilai + maju));
  fase += 0.035 * dt;
  arus += Math.sqrt(nilai / 100) * 2.6 * dt;
  gambar();
  if (Math.abs(maju) > 0.002) tulis();
  requestAnimationFrame(detak);
}
function mulai() {
  if (berjalan || diam.matches) return;
  berjalan = true;
  lalu = performance.now();
  requestAnimationFrame(detak);
}

slide.addEventListener("input", () => {
  if (diam.matches) { nilai = +slide.value; gambar(); tulis(); }
  if (gangguan) jelaskan();
});

let pernahGangguan = false;

function jelaskan() {
  $("#pesan").textContent = gangguan
    ? t("LT-101 membaca {g}%, padahal tekanan dasar setara {n}% dan flow tidak ikut naik. Dua alat sepakat, satu tidak. Kemungkinan ada penumpukan di antena radar yang memantulkan gema palsu.", { g: GEMA_PALSU, n: slide.value })
    : t(pernahGangguan
      ? "Antena bersih. Level dari radar dan tekanan dasar kembali cocok."
      : "Geser permukaan cairan, atau buat gangguan dan lihat cara melacaknya.");
  $("#gangguan").textContent = t(gangguan ? "Bersihkan antena" : "Buat gangguan");
}

$("#gangguan").addEventListener("click", () => {
  gangguan = !gangguan;
  pernahGangguan = true;
  $("#kerak").setAttribute("opacity", gangguan ? 1 : 0);
  $("#baca-l").classList.toggle("salah", gangguan);
  jelaskan();
  gambar();
  tulis();
});

gambar();
tulis();
new IntersectionObserver(([e]) => {
  terlihat = e.isIntersecting;
  if (terlihat) mulai();
}).observe($("#panggung"));

/* ---------- Titik loop check ---------- */
function hitung() {
  const a = $("#bawah").valueAsNumber;
  const b = $("#atas").valueAsNumber;
  const sah = Number.isFinite(a) && Number.isFinite(b) && a !== b;
  $("#titik").replaceChildren(...[0, 25, 50, 75, 100].map((p) => {
    const tr = buat("tr");
    const hasil = sah ? `${angka(a + ((b - a) * p) / 100)} ${$("#satuan").value}` : "–";
    tr.append(buat("td", `${p}%`), buat("td", `${4 + 0.16 * p} mA`), buat("td", hasil));
    return tr;
  }));
}
$("#cek").addEventListener("input", hitung);
$("#cek").addEventListener("submit", (e) => e.preventDefault());
hitung();

/* ---------- Ganti bahasa ----------
   Semua teks tetap dicatat sekali, lalu ditukar lewat daftar EN. */
const teksTetap = [];
const jalan = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (jalan.nextNode()) {
  const n = jalan.currentNode;
  const asli = n.data.trim();
  if (asli && !n.parentElement.closest("script, #pesan, #gangguan, #setara, #titik, #lcd-l, #lcd-p, #lcd-f, #nilai-l, #nilai-p, #nilai-f, #ma")) {
    teksTetap.push((x) => { n.data = x(asli); });
  }
}
document.querySelectorAll("[aria-label], [alt], meta[name=description]").forEach((el) => {
  const nama = ["aria-label", "alt", "content"].find((a) => el.hasAttribute(a));
  const asli = el.getAttribute(nama);
  teksTetap.push((x) => el.setAttribute(nama, x(asli)));
});

function pakaiBahasa(b) {
  bahasa = b;
  document.documentElement.lang = b;
  teksTetap.forEach((ganti) => ganti(t));
  document.querySelectorAll("[data-bahasa]").forEach((el) => el.setAttribute("aria-pressed", el.dataset.bahasa === b));
  jelaskan();
  tulis();
  hitung();
}
document.querySelectorAll("[data-bahasa]").forEach((el) => el.addEventListener("click", () => {
  pakaiBahasa(el.dataset.bahasa);
  try { localStorage.setItem("bahasa", bahasa); } catch {}
}));
let tersimpan;
try { tersimpan = localStorage.getItem("bahasa"); } catch {}
if (tersimpan === "en") pakaiBahasa("en");
