const $ = (s) => document.querySelector(s);
const angka = (n, min = 0, max = 3) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: min, maximumFractionDigits: max });

function buat(tag, teks, kelas) {
  const el = document.createElement(tag);
  if (teks) {
    el.textContent = teks;
    if (teks.startsWith("[")) el.classList.add("kosong");
  }
  if (kelas) el.classList.add(kelas);
  return el;
}

// Isi profil
document.querySelectorAll("[data-isi]").forEach((el) => {
  el.textContent = PROFIL[el.dataset.isi];
});
PROFIL.riwayat.forEach((r) => {
  const li = buat("li");
  li.append(buat("h3", r.judul), buat("p", r.tempat), buat("p", r.ket, "tempat"));
  $("#jejak").append(li);
});

if (PROFIL.proyek.length) {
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
} else {
  document.querySelectorAll("#proyek, #nav-proyek, .ke-proyek").forEach((el) => el.remove());
}

PROFIL.kontak.filter((k) => k.tautan).forEach((k) => {
  const li = buat("li");
  const isi = buat("a", k.teks);
  isi.href = k.tautan;
  li.append(buat("span", k.jenis), isi);
  $("#saluran").append(li);
});

// Tangki: salinan lapis hero berwarna terbalik, dipotong setinggi cairan
const hero = $(".hero");
const slide = $("#level");
const cairan = $("#lapis").cloneNode(true);
cairan.removeAttribute("id");
cairan.classList.add("cairan");
cairan.setAttribute("aria-hidden", "true");
cairan.inert = true;
cairan.querySelectorAll("h1").forEach((h) => h.setAttribute("role", "presentation"));
$("#lapis").after(cairan);

function level(v) {
  const ma = angka(4 + 0.16 * v, 2, 2);
  hero.style.setProperty("--lv", v);
  $("#ma").textContent = `${ma} mA`;
  $("#persen").textContent = `Level ${Math.round(v)}%`;
  slide.setAttribute("aria-valuetext", `Level ${Math.round(v)} persen, ${ma} miliampere`);
}

let disentuh = false;
slide.addEventListener("input", () => {
  disentuh = true;
  hero.classList.add("digeser");
  level(+slide.value);
});

const target = +slide.value;
if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) {
  level(target);
} else {
  let mulai;
  const isiTangki = (t) => {
    if (disentuh) return;
    mulai ??= t;
    const x = Math.min((t - mulai) / 1500, 1);
    level(target * (1 - (1 - x) ** 3));
    if (x < 1) requestAnimationFrame(isiTangki);
  };
  requestAnimationFrame(isiTangki);
}

// Titik loop check
function hitung() {
  const a = $("#bawah").valueAsNumber;
  const b = $("#atas").valueAsNumber;
  const sah = Number.isFinite(a) && Number.isFinite(b) && a !== b;
  $("#titik").replaceChildren(...[0, 25, 50, 75, 100].map((p) => {
    const tr = buat("tr");
    const nilai = sah ? `${angka(a + ((b - a) * p) / 100)} ${$("#satuan").value}` : "–";
    tr.append(buat("td", `${p}%`), buat("td", `${4 + 0.16 * p} mA`), buat("td", nilai));
    return tr;
  }));
}
$("#cek").addEventListener("input", hitung);
$("#cek").addEventListener("submit", (e) => e.preventDefault());
hitung();
