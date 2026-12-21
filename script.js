// Mobil menü
const menu = document.getElementById("menu");
document.getElementById("menuBtn").addEventListener("click", function () {
  menu.classList.toggle("acik");
});

// Koyu / açık tema
const temaBtn = document.getElementById("temaBtn");
temaBtn.addEventListener("click", function () {
  const koyu = document.body.classList.toggle("koyu");
  temaBtn.textContent = koyu ? "Açık tema" : "Koyu tema";
});

// Araç filtreleme
const filtreler = document.querySelectorAll(".filtre");
filtreler.forEach(function (buton) {
  buton.addEventListener("click", function () {
    filtreler.forEach(b => b.classList.remove("aktif"));
    buton.classList.add("aktif");
    const tur = buton.dataset.tur;
    document.querySelectorAll(".kart").forEach(function (kart) {
      kart.classList.toggle("gizli", tur !== "hepsi" && kart.dataset.tur !== tur);
    });
  });
});

// SSS akordeon
document.querySelectorAll(".soru").forEach(function (soru) {
  soru.addEventListener("click", function () {
    soru.nextElementSibling.classList.toggle("acik");
  });
});

// Karakter sayacı
const mesaj = document.getElementById("mesaj");
mesaj.addEventListener("input", function () {
  document.getElementById("sayac").textContent = mesaj.value.length + " / 200";
});

// Form doğrulama
document.getElementById("form").addEventListener("submit", function (e) {
  const ad = document.getElementById("ad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();
  const epostaKalibi = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const adHata = ad === "" ? "Adınızı yazın." : "";
  let epostaHata = "";
  if (eposta === "") epostaHata = "E-posta adresinizi yazın.";
  else if (!epostaKalibi.test(eposta)) epostaHata = "Geçerli bir e-posta yazın.";
  const mesajHata = mesaj.value.trim() === "" ? "Mesajınızı yazın." : "";

  document.getElementById("adHata").textContent = adHata;
  document.getElementById("epostaHata").textContent = epostaHata;
  document.getElementById("mesajHata").textContent = mesajHata;

  // Hata varsa form gönderilmez
  if (adHata || epostaHata || mesajHata) e.preventDefault();
});
