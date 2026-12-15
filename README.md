# Staj ve İş İlanı Panosu

**Ad Soyad:** Nursima Aktaş
**Yayın adresi:** https://nursimaaktas.github.io/webtek-ilan-panosu/

Web Teknolojileri dersi (ISE-201) dönem ödevi. Staj ve iş ilanlarını tek sayfada gösteren, süzülebilen ve aranabilen, ilgilenilen ilanların listeye eklenebildiği bir ilan panosudur. Yalnızca HTML, CSS ve JavaScript kullanıldı, sunucu tarafı yoktur.

## Adımlar

- **Adım 0:** GitHub'da `webtek-ilan-panosu` adında herkese açık bir depo açtım. İçine yalnızca bir başlık taşıyan `index.html` koyup `git add`, `commit` ve `push` ile gönderdim. Settings → Pages bölümünden `main` dalını açarak siteyi yayına aldım.
- **Adım 1:** Sayfanın iskeletini `header`, `nav`, `main`, iki `section` ve `footer` ile kurdum. `nav` bağlantıları ilanlar ve başvuru bölümlerine gidiyor. İlanlar bölümüne `#durum` ve `#ilanlar` öğelerini koydum.
- **Adım 2:** `#basvuru` formunu hazırladım. Ad soyad, e-posta, cep telefonu, bağlantı, ilgi alanı ve onay kutusu alanlarının hepsi zorunlu. Telefon için `pattern` ile "05 ile başlayan 11 rakam" kuralını yazdım. Her alanın `label`'ı `for` ve `id` ile bağlı. `form.js` formun sayfayı yenilemesini engelliyor, "Başvurunuz alındı." yazıyor ve formu temizliyor.
- **Adım 3:** `stil.css` dosyasında `:root` içine `--ton` ve `--ana` değişkenlerini yazdım. Başlık, bağlantı ve düğme gibi yerlerde ana rengi bu değişkenden aldım.
- **Adım 4:** İlan kartlarını CSS Grid ile duyarlı bir ızgaraya dizdim. Telefon genişliğinde tek sütun, geniş ekranda birden fazla sütun görünüyor.
- **Adım 5:** `app.js` içinde `fetch` ile `ilanlar.json` dosyasını okuttum. Yanıt başarısızsa durum kodunu içeren bir hata fırlatıyorum, başarılıysa gövdeyi `await yanit.json()` ile okuyorum. JSON dosyasına 9 ve 10 numaralı iki hayali ilan ekledim.
- **Adım 6:** `#alan` seçim kutusu ve `#arama` arama kutusu ekledim. `filtrele` fonksiyonu `filter` ile ilanları alana ve aranan metne göre süzüyor. İkisi birlikte çalışıyor ve büyük/küçük harf fark etmiyor. Hiç ilan kalmazsa `#durum` "bos" durumuna geçiyor.
- **Adım 7:** Her karta "Listeme ekle" / "Listemden çıkar" düğmesi koydum. Liste, ilan id'lerinden oluşan bir dizi olarak `localStorage`'da `basvuracaklarim` anahtarıyla saklanıyor ve sayfa yenilense de korunuyor. Başlığın yanındaki `#liste-sayisi` listedeki ilan sayısını gösteriyor. Tıklamaları `#ilanlar` üzerinde tek bir dinleyiciyle (olay delegasyonu) yakalıyorum. `dataset` ile gelen id metin olduğu için `Number(...)` ile sayıya çeviriyorum.
- **Adım 8:** Veriyi getiren kodu `veri.js` dosyasına taşıdım ve `ilanlariGetir` fonksiyonunu `export` ettim. `app.js` bunu `import` ediyor. `index.html`'de betiği `type="module"` olarak bağladım.

## Yapay zekâ kullanımı

Bu ödevde yapay zekâ asistanı (Claude) kullandım.

- **Adımları anlamak için:** Ödev metnini ve her adımın ne istediğini açıklattım, sırayla ne yapmam gerektiğini sordum.
- **Kod için:** Adım 5'teki `app.js` boşluklarında, Adım 6'daki `filtrele` fonksiyonunda, Adım 7'deki `localStorage` ve olay delegasyonu kodunda ve Adım 8'deki `veri.js` modülünde yardım aldım.
- **Hata ayıklama için:** `app.js` ve `ilanlar.json` boş kaydedildiğinde içeriği yeniden yazdırıp yardım aldım. Adım 8'de çıkan `Identifier 'baslat' has already been declared` hatasını Console çıktısıyla birlikte sorup çözdüm. Git komutlarında ve commit durumunu kontrol etmekte de yardım aldım.
- **Kendim yaptıklarım:** Depoyu açma, Pages'i yayına alma, dosyaları klasöre koyma, dosyaları oluşturma, kodu yazma, kodu çalıştırıp deneme, her adımın commit ve push işlemlerini ben yaptım. Kodun ne yaptığını açıklamalarla anlamaya çalıştım.