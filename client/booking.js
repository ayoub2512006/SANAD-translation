
document.addEventListener("DOMContentLoaded", () => {

let savedLang = localStorage.getItem("selectedLanguage") || "en";

const languageSelect = document.getElementById("languageSelect");
languageSelect.value = savedLang;

languageSelect.addEventListener("change", e=>{
savedLang = e.target.value;
localStorage.setItem("selectedLanguage", savedLang);
updateTranslations();
});

const translations = {

en:{
pageTitle:"Book Appointment",
chooseService:"Choose Service",
services:["Translation","Form Filling","Appointment Support"],
chooseLanguage:"Choose Language",
languages:["Arabic","German","Kurdish","English","French","Turkish","Spanish"],
date:"Date",
time:"Time",
name:"Your Name",
phone:"Phone Number",
notes:"Notes",
sendBooking:"Send Booking",
success:"Booking sent ✔",
error:"Error sending booking"
},

ar:{
pageTitle:"حجز موعد",
chooseService:"اختر الخدمة",
services:["ترجمة","ملء النماذج","دعم المواعيد"],
chooseLanguage:"اختر اللغة",
languages:["العربية","الألمانية","الكردية","الإنجليزية","الفرنسية","التركية","الإسبانية"],
date:"التاريخ",
time:"الوقت",
name:"اسمك",
phone:"رقم الهاتف",
notes:"ملاحظات",
sendBooking:"إرسال الحجز",
success:"تم إرسال الحجز ✔",
error:"حدث خطأ أثناء إرسال الحجز"
},

de:{
pageTitle:"Termin buchen",
chooseService:"Dienst auswählen",
services:["Übersetzung","Formular ausfüllen","Termin Hilfe"],
chooseLanguage:"Sprache auswählen",
languages:["Arabisch","Deutsch","Kurdisch","Englisch","Französisch","Türkisch","Spanisch"],
date:"Datum",
time:"Uhrzeit",
name:"Ihr Name",
phone:"Telefonnummer",
notes:"Notizen",
sendBooking:"Buchung senden",
success:"Buchung gesendet ✔",
error:"Fehler beim Senden"
},

ku:{
pageTitle:"Rezervasyon Bikin",
chooseService:"Xizmet Hilbijêre",
services:["Wergêr","Tijîkirina Formê","Alîkariya Randevû"],
chooseLanguage:"Ziman Hilbijêre",
languages:["Erebî","Almanî","Kurdî","Îngilîzî","Fransî","Tirkî","Spanî"],
date:"Dîrok",
time:"Dem",
name:"Navê te",
phone:"Hejmara Telefonê",
notes:"Têbînî",
sendBooking:"Şandin",
success:"Rezervasyon hate şandin ✔",
error:"Çewtî çêbû"
},

fr:{
pageTitle:"Réserver un rendez-vous",
chooseService:"Choisir le service",
services:["Traduction","Remplir un formulaire","Support de rendez-vous"],
chooseLanguage:"Choisir la langue",
languages:["Arabe","Allemand","Kurde","Anglais","Français","Turc","Espagnol"],
date:"Date",
time:"Heure",
name:"Votre nom",
phone:"Numéro de téléphone",
notes:"Notes",
sendBooking:"Envoyer la réservation",
success:"Réservation envoyée ✔",
error:"Erreur lors de l'envoi"
},

tr:{
pageTitle:"Randevu Al",
chooseService:"Hizmet Seç",
services:["Çeviri","Form Doldurma","Randevu Desteği"],
chooseLanguage:"Dil Seç",
languages:["Arapça","Almanca","Kürtçe","İngilizce","Fransızca","Türkçe","İspanyolca"],
date:"Tarih",
time:"Saat",
name:"Adınız",
phone:"Telefon Numarası",
notes:"Notlar",
sendBooking:"Gönder",
success:"Rezervasyon gönderildi ✔",
error:"Gönderme hatası"
},

es:{
pageTitle:"Reservar cita",
chooseService:"Elegir servicio",
services:["Traducción","Rellenar formulario","Soporte de cita"],
chooseLanguage:"Elegir idioma",
languages:["Árabe","Alemán","Kurdo","Inglés","Francés","Turco","Español"],
date:"Fecha",
time:"Hora",
name:"Tu nombre",
phone:"Número de teléfono",
notes:"Notas",
sendBooking:"Enviar reserva",
success:"Reserva enviada ✔",
error:"Error al enviar"
}

};

function updateTranslations(){

const t = translations[savedLang];

document.getElementById("pageTitle").innerText = t.pageTitle;

const labels = document.querySelectorAll("form label");

labels[0].innerText = t.chooseService;
labels[1].innerText = t.chooseLanguage;
labels[2].innerText = t.date;
labels[3].innerText = t.time;
labels[4].innerText = t.name;
labels[5].innerText = t.phone;
labels[6].innerText = t.notes;

const serviceSelect = document.querySelector("form select:nth-of-type(1)");
serviceSelect.innerHTML = "";

const firstOption1 = document.createElement("option");
firstOption1.value="";
firstOption1.textContent=t.chooseService;
serviceSelect.appendChild(firstOption1);

t.services.forEach(service=>{
const opt=document.createElement("option");
opt.textContent=service;
serviceSelect.appendChild(opt);
});

const langSelectForm = document.querySelector("form select:nth-of-type(2)");
langSelectForm.innerHTML="";

const firstOption2=document.createElement("option");
firstOption2.value="";
firstOption2.textContent=t.chooseLanguage;
langSelectForm.appendChild(firstOption2);

t.languages.forEach(language=>{
const opt=document.createElement("option");
opt.textContent=language;
langSelectForm.appendChild(opt);
});

document.querySelector("form button").innerText = t.sendBooking;

}

updateTranslations();

document.getElementById("bookingForm").addEventListener("submit", async e=>{

e.preventDefault();

const form = e.target;

const data = {
service: form[0].value,
language: form[1].value,
date: form[2].value,
time: form[3].value,
name: form[4].value,
phone: form[5].value,
notes: form[6].value
};

const token = localStorage.getItem("clientToken");

const res = await fetch("/api/bookings",{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer " + token
},
body:JSON.stringify(data)
});

const t = translations[savedLang];

if(res.ok){
document.getElementById("successMsg").innerText = t.success;
form.reset();
}else{
alert(t.error);
}

});

});