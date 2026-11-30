importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyA4s2IrlfzIBxiM_RFZ093o_BhrF4mpToA',
  authDomain: 'love-score-lc.firebaseapp.com',
  projectId: 'love-score-lc',
  storageBucket: 'love-score-lc.firebasestorage.app',
  messagingSenderId: '147116561682',
  appId: '1:147116561682:web:1de322dbe51baf0145cfcb'
});

// As notificações chegam com o bloco "notification" e o SDK as exibe automaticamente.
firebase.messaging();
