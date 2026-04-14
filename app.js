// ======== MODELS + STORE (localStorage) ========

const STORE_KEY = "AdminM25_6_v1";

function getStore() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) return { users: {}, data: {}, rights: {} };
  try {
    return JSON.parse(raw);
  } catch {
    return { users: {}, data: {}, rights: {} };
  }
}

function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

function ensureUserStore(user) {
  const store = getStore();
  if (!store.users[user]) {
    store.users[user] = { role: "guest", createdAt: Date.now() };
  }
  if (!store.data[user]) {
    store.data[user] = {}; // année → mois → entrées/sorties
  }
  if (!store.rights[user]) {
    store.rights[user] = {
      p10: { rate: 10, items: [] },
      p20: { rate: 20, items: [] },
      p15: { rate: 15, items: [] }
    };
  }
  saveStore(store);
}

// ======== AUTH & USER MANAGEMENT ========

let currentUser = null;

function login(username, password) {
  const store = getStore();
  const u = store.users[username];
  if (!u) return false;
  // Simule un mot de passe simple
  if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("service-worker.js")
      .then((registration) => {
        console.log("ServiceWorker enregistré :", registration.scope);
      })
      .catch((err) => {
        console.error("Échec d’enregistrement du ServiceWorker :", err);
      });
  });
}