// Bildirim çalışanı (Firebase Cloud Messaging). araclar/pwa-yap.js yazar.
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({"apiKey":"AIzaSyCeH5oV4hvAQrXO_IDfhO2wVYRbPjG4oUs","authDomain":"omere-gorevler.firebaseapp.com","projectId":"omere-gorevler","storageBucket":"omere-gorevler.firebasestorage.app","messagingSenderId":"444345207053","appId":"1:444345207053:web:6e2e8a16e262e09e7f0844"});
firebase.messaging();
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
