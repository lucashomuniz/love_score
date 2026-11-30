const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { setGlobalOptions } = require('firebase-functions/v2');
const admin = require('firebase-admin');

admin.initializeApp();
setGlobalOptions({ region: 'southamerica-east1', maxInstances: 2 });

const BASE = 'https://lucashomuniz.github.io/love_score/';
const fmt = t => (t / 10).toFixed(1).replace('.', ',');

// Quando uma nota é salva, avisa a pessoa que recebeu a nota.
exports.notifyScore = onDocumentCreated('history/{id}', async event => {
  const h = event.data && event.data.data();
  if (!h || !h.target) return;

  const ref = admin.firestore().doc(`tokens/${h.target}`);
  const snap = await ref.get();
  const tokens = snap.exists ? (snap.data().list || []) : [];
  if (!tokens.length) return;

  const sign = h.delta > 0 ? '+' : '−';
  const body = `Sua nota mudou para ${fmt(h.after)} (${sign}${fmt(Math.abs(h.delta))})`;
  const link = `${BASE}?u=${h.target === 'lucas' ? 'marido' : 'esposa'}`;

  const res = await admin.messaging().sendEachForMulticast({
    tokens,
    notification: { title: 'Love Score', body },
    webpush: { notification: { icon: `${BASE}icon.png` }, fcmOptions: { link } }
  });

  // Remove tokens que deixaram de existir (app apagado do celular).
  const dead = [];
  res.responses.forEach((r, i) => {
    const code = r.error && r.error.code;
    if (code === 'messaging/registration-token-not-registered' || code === 'messaging/invalid-registration-token') dead.push(tokens[i]);
  });
  if (dead.length) await ref.update({ list: admin.firestore.FieldValue.arrayRemove(...dead) });
});
