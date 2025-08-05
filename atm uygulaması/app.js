let Bakiye = 3000;

let yeniSatir = "\r\n";
let metin = "1-Bakiye" + yeniSatir
    + "2-Para Çekme" + yeniSatir
    + "3-Para Yatırma" + yeniSatir
    + "4-Çıkış"+yeniSatir
    + "lütfen bir tanesini seçiniz";

let secim = prompt(metin);
switch (secim) {
    case "1":
        alert(Bakiye);
        break;
    case "2":
        let çekilenTutar = Number(prompt("Çekmek istediğiniz tutarı giriniz:"));
        if (çekilenTutar < Bakiye) {
            Bakiye = Bakiye - çekilenTutar;
            alert("Kalan bakiye:" + Bakiye);
        }
        else {
            alert("Yeterli bakiyeniz bulunmamaktadır" + yeniSatir
                + "bakiyeniz:" + Bakiye + " "
                + "Çekilen Tutar" + çekilenTutar);
        }
        break;
    case "3":
        let yatirilanTutar = Number(prompt("Yatırmak istediğiniz tutarı giriniz:"));
        Bakiye = Bakiye + yatirilanTutar;
        alert("Yeni bakiyeniz:" + Bakiye);
        break;
    case "4":
        console.log("Sistemden çıkış yapılıyor");
        break;
    default:
        alert("Lütfen 1-4 arasında değer giriniz");
        break;




}