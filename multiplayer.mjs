const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAJjTf0Lbs71a0XOd__WRq7Wl4Ai0w0KEg",
  authDomain: "viaveritatis-9d591.firebaseapp.com",
  projectId: "viaveritatis-9d591",
  storageBucket: "viaveritatis-9d591.firebasestorage.app",
  messagingSenderId: "684788087187",
  appId: "1:684788087187:web:6edb365067a1d7b9a49066",
  measurementId: "G-5YK8JH19RB"
};

const SDK = "https://www.gstatic.com/firebasejs/13.5.1/firebase-";
const APP_NAME = "via-veritatis-multiplayer";
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_GAME_BYTES = 850000;

export function createRoomCode(random = globalThis.crypto) {
  if (!random?.getRandomValues) throw new Error("Este navegador no ofrece generación segura de códigos.");
  const bytes = new Uint8Array(8);
  random.getRandomValues(bytes);
  return Array.from(bytes, byte => CODE_ALPHABET[byte & 31]).join("");
}

export function validRoomCode(value) {
  return typeof value === "string" && /^[A-HJ-NP-Z2-9]{8}$/.test(value);
}

export function normalizePlayerName(value) {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, 35);
}

export function validMode(value) {
  return value === "realtime" || value === "async";
}

export function mayStartRoom(room, uid) {
  return Boolean(room && room.phase === "waiting" && room.hostUid === uid &&
    Array.isArray(room.players) && room.players.length >= 2 && room.players.length <= 6);
}

export function mayExpireAnswer({ mode, phase, deadline, now, responderUid, uid }) {
  return mode === "realtime" && phase === "answer" &&
    Number.isFinite(deadline) && Number.isFinite(now) && now >= deadline &&
    typeof uid === "string" && uid.length > 0 && uid === responderUid;
}

export function createClient({ onRoom = () => {}, onStatus = () => {} } = {}) {
  let f = null;
  let app = null;
  let auth = null;
  let db = null;
  let uid = null;
  let currentCode = null;
  let unsubscribe = null;
  let boot = null;
  let persistenceConfigured = false;
  let persistenceLimited = false;

  const report = message => {
    try { onStatus(String(message)); } catch {}
  };

  async function connect(interactive = false) {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      throw new Error("Necesitás conexión a internet para usar el multijugador.");
    }

    if (!boot) {
      boot = Promise.all([
        import(SDK + "app.js"),
        import(SDK + "auth.js"),
        import(SDK + "firestore.js")
      ]).then(([appSdk, authSdk, firestoreSdk]) => {
        f = Object.assign({}, appSdk, authSdk, firestoreSdk);
        app = f.getApps().find(item => item.name === APP_NAME) ||
          f.initializeApp(FIREBASE_CONFIG, APP_NAME);
        auth = f.getAuth(app);
        db = f.getFirestore(app);
        return { f, auth, db };
      }).catch(error => {
        boot = null;
        throw error;
      });
    }
    await boot;

    if (!persistenceConfigured) {
      try {
        await f.setPersistence(auth, f.browserLocalPersistence);
      } catch {
        persistenceLimited = true;
        if (f.browserSessionPersistence) {
          try { await f.setPersistence(auth, f.browserSessionPersistence); }
          catch { throw new Error("El navegador no permite conservar la sesión. Revisá su configuración de almacenamiento."); }
        } else {
          throw new Error("No se pudo conservar la sesión de esta partida.");
        }
      }
      persistenceConfigured = true;
    }

    await auth.authStateReady();
    if (!interactive) await f.getRedirectResult(auth);
    if (!auth.currentUser && interactive) {
      const redirectResult = await f.getRedirectResult(auth);
      if (!redirectResult?.user && !auth.currentUser) {
        const provider = new f.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        try {
          await f.signInWithPopup(auth, provider);
        } catch (error) {
          const fallbackCodes = new Set([
            "auth/popup-blocked", "auth/popup-closed-by-user",
            "auth/cancelled-popup-request",
            "auth/operation-not-supported-in-this-environment"
          ]);
          if (!fallbackCodes.has(error?.code) || !f.browserSupportsRedirects?.() || error?.code === "auth/popup-closed-by-user" || error?.code === "auth/cancelled-popup-request") throw error;
          report("Abriendo Google para autenticar la partida…");
          await f.signInWithRedirect(auth, provider);
          return null;
        }
      }
    }
    if (!auth.currentUser) return null;

    uid = auth.currentUser.uid;
    if (persistenceLimited) report("Sesión de juego recuperable mientras esta pestaña o sesión del navegador siga activa.");
    else report("Conectado al multijugador.");
    return uid;
  }

  function stopWatching() {
    if (typeof unsubscribe === "function") unsubscribe();
    unsubscribe = null;
    currentCode = null;
  }

  function watch(code) {
    stopWatching();
    currentCode = code;
    const roomRef = f.doc(db, "vvRooms", code);
    unsubscribe = f.onSnapshot(roomRef, snapshot => {
      if (!snapshot.exists()) {
        onRoom({ code, missing: true });
        return;
      }
      const room = { ...snapshot.data(), code };
      if (!Array.isArray(room.memberUids) || !room.memberUids.includes(uid)) {
        onRoom({ code, forbidden: true });
        return;
      }
      onRoom(room);
    }, error => {
      report(error?.code === "permission-denied"
        ? "Firebase rechazó el acceso a esta sala. Revisá las reglas publicadas."
        : "Se interrumpió la escucha de la partida. Se conserva la última copia local.");
    });
  }

  async function createRoom(name, mode) {
    const playerName = normalizePlayerName(name);
    if (!playerName) throw new Error("Escribí tu nombre para crear la sala.");
    if (!validMode(mode)) throw new Error("Elegí una modalidad válida.");
    const userId = await connect(true);
    if (!userId) throw new Error("No se pudo recuperar la identidad de juego.");
    for (let attempt = 0; attempt < 5; attempt++) {
      const code = createRoomCode();
      const ref = f.doc(db, "vvRooms", code);
      const created = await f.runTransaction(db, async tx => {
        const existing = await tx.get(ref);
        if (existing.exists()) return false;
        tx.set(ref, {
          hostUid: userId,
          memberUids: [userId],
          players: [{ uid: userId, name: playerName }],
          mode,
          phase: "waiting",
          revision: 1,
          game: "",
          createdAt: f.serverTimestamp(),
          updatedAt: f.serverTimestamp()
        });
        return true;
      });
      if (created) {
        watch(code);
        return { code, uid: userId, persistenceLimited };
      }
    }
    throw new Error("No se pudo reservar un código de sala. Volvé a intentarlo.");
  }

  async function joinRoom(codeValue, name) {
    const code = String(codeValue || "").trim().toUpperCase();
    const playerName = normalizePlayerName(name);
    if (!validRoomCode(code)) throw new Error("El código debe tener ocho caracteres.");
    if (!playerName) throw new Error("Escribí tu nombre para unirte.");
    const userId = await connect(true);
    if (!userId) throw new Error("No se pudo recuperar la identidad de juego.");
    const ref = f.doc(db, "vvRooms", code);
    await f.runTransaction(db, async tx => {
      const snapshot = await tx.get(ref);
      if (!snapshot.exists()) throw new Error("No encontramos esa sala. Revisá el código.");
      const room = snapshot.data();
      if (room.phase !== "waiting") {
        if (Array.isArray(room.memberUids) && room.memberUids.includes(userId)) return;
        throw new Error("La partida ya comenzó. Solo pueden volver a entrar sus participantes.");
      }
      if (!Array.isArray(room.memberUids) || !Array.isArray(room.players)) {
        throw new Error("La sala tiene un formato incompatible.");
      }
      if (room.memberUids.includes(userId)) return;
      if (room.players.some(player => String(player?.name ?? "").trim().toLocaleLowerCase() === playerName.toLocaleLowerCase())) {
        throw new Error("Ese nombre ya está en uso en esta sala. Elegí otro para distinguir a los participantes.");
      }
      if (room.players.length >= 6) throw new Error("La sala ya alcanzó el máximo de seis participantes.");
      const nextRevision = Number(room.revision || 0) + 1;
      tx.update(ref, {
        memberUids: [...room.memberUids, userId],
        players: [...room.players, { uid: userId, name: playerName }],
        revision: nextRevision,
        updatedAt: f.serverTimestamp()
      });
    });
    watch(code);
    return { code, uid: userId, persistenceLimited };
  }

  async function resumeRoom(codeValue) {
    const code = String(codeValue || "").trim().toUpperCase();
    if (!validRoomCode(code)) throw new Error("El código guardado no es válido.");
    const userId = await connect(false);
    if (!userId) return { resumed: false, reason: "no-session" };
    const ref = f.doc(db, "vvRooms", code);
    const snapshot = await f.getDoc(ref);
    if (!snapshot.exists()) return { resumed: false, reason: "missing" };
    const room = snapshot.data();
    if (!Array.isArray(room.memberUids) || !room.memberUids.includes(userId)) {
      return { resumed: false, reason: "identity-changed" };
    }
    watch(code);
    return { resumed: true, code, uid: userId, room, persistenceLimited };
  }

  async function startGame(code, game) {
    const userId = await connect(false);
    const ref = f.doc(db, "vvRooms", code);
    const serialized = typeof game === "string" ? game : JSON.stringify(game);
    if (new TextEncoder().encode(serialized).length > MAX_GAME_BYTES) {
      throw new Error("La partida supera el tamaño permitido.");
    }
    const revision = await f.runTransaction(db, async tx => {
      const snapshot = await tx.get(ref);
      if (!snapshot.exists()) throw new Error("La sala ya no existe.");
      const room = snapshot.data();
      if (!mayStartRoom(room, userId)) throw new Error("Solo quien creó la sala puede iniciar una partida con al menos dos participantes.");
      const nextRevision = Number(room.revision || 0) + 1;
      tx.update(ref, {
        phase: "playing",
        game: serialized,
        revision: nextRevision,
        updatedAt: f.serverTimestamp()
      });
      return nextRevision;
    });
    return { revision, serialized };
  }

  async function saveGame(code, serialized, expectedRevision, finished = false) {
    const userId = await connect(false);
    if (new TextEncoder().encode(serialized).length > MAX_GAME_BYTES) {
      throw new Error("La partida supera el tamaño permitido.");
    }
    const ref = f.doc(db, "vvRooms", code);
    return f.runTransaction(db, async tx => {
      const snapshot = await tx.get(ref);
      if (!snapshot.exists()) throw new Error("La sala ya no existe.");
      const room = snapshot.data();
      if (!Array.isArray(room.memberUids) || !room.memberUids.includes(userId)) {
        throw new Error("Esta cuenta ya no pertenece a la sala.");
      }
      if (room.phase !== "playing" || room.revision !== expectedRevision) {
        return { ok: false, revision: room.revision, room };
      }
      const revision = room.revision + 1;
      tx.update(ref, {
        phase: finished ? "finished" : "playing",
        game: serialized,
        revision,
        updatedAt: f.serverTimestamp()
      });
      return { ok: true, revision };
    });
  }

  async function cancelWaitingRoom(code) {
    const userId = await connect(false);
    const ref = f.doc(db, "vvRooms", code);
    return f.runTransaction(db, async tx => {
      const snapshot = await tx.get(ref);
      if (!snapshot.exists()) return false;
      const room = snapshot.data();
      if (room.hostUid !== userId || room.phase !== "waiting") {
        throw new Error("Solo quien creó la sala puede cancelar una sala que todavía espera.");
      }
      tx.delete(ref);
      return true;
    });
  }


  async function account(interactive=false) {
    const id=await connect(interactive);
    return id ? {uid:id, name:auth.currentUser.displayName||auth.currentUser.email||"Google", persistenceLimited} : null;
  }
  async function logout() {
    await connect(false);
    stopWatching();
    await f.signOut(auth);
    uid=null;
  }
  // Transaction reads the server; the caller decides using the exact previous payload.
  async function syncProfile(expectedUid, decide) {
    const id=await connect(false);
    if(!id || id!==expectedUid) throw Error("La cuenta activa no corresponde a este perfil.");
    const ref=f.doc(db,"vvProfiles",id);
    return f.runTransaction(db,async tx=>{
      const snapshot=await tx.get(ref);
      if(auth.currentUser?.uid!==expectedUid) throw Error("La cuenta cambió.");
      const remote=snapshot.exists()?snapshot.data().payload:null;
      const result=decide(remote);
      if(result.action==="upload"){
        if(new TextEncoder().encode(result.payload).length>MAX_GAME_BYTES)throw Error("La copia supera el tamaño permitido.");
        tx.set(ref,{payload:result.payload,updatedAt:f.serverTimestamp()});
      }
      return {...result,remote};
    });
  }

  return {
    account, logout, syncProfile, createRoom, joinRoom, resumeRoom, startGame, saveGame, cancelWaitingRoom,
    stopWatching, get uid() { return uid; },
    get currentCode() { return currentCode; },
    get persistenceLimited() { return persistenceLimited; }
  };
}

