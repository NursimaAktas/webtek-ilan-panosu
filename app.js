// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
const ANAHTAR = "basvuracaklarim";

// localStorage'dan listeyi okur. Bozuk ya da boşsa boş dizi döndürür.
function listeyiOku() {
  try {
    const veri = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(veri) ? veri : [];
  } catch {
    return [];
  }
}

let basvuracaklar = listeyiOku();

// Listeyi localStorage'a yazar.
function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(basvuracaklar));
}

// Başlığın yanındaki sayacı günceller.
function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvuracaklar.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

    const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = basvuracaklar.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçilen alana ve yazılan metne göre ilanları süzer, sonucu çizer.
function filtrele() {
  const alan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) =>
    (alan === "" || ilan.alan === alan) &&
    (ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
     ilan.firma.toLocaleLowerCase("tr").includes(aranan))
  );

  ciz(sonuc);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    if (!yanit.ok) throw new Error("Sunucu hatası: " + yanit.status);

    ilanlar = await yanit.json();

      filtrele();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

$("#alan").addEventListener("change", filtrele);
$("#arama").addEventListener("input", filtrele);

$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.closest(".kart").dataset.id);

  if (basvuracaklar.includes(id)) {
    basvuracaklar = basvuracaklar.filter((x) => x !== id);
  } else {
    basvuracaklar.push(id);
  }

  listeyiKaydet();
  sayaciGuncelle();
  filtrele();
});

sayaciGuncelle();

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);

    filtrele();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}