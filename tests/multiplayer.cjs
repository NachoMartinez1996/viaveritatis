const assert = require("node:assert/strict");

(async () => {
  const mp = await import("../multiplayer.mjs");
  const code = mp.createRoomCode();
  assert.equal(code.length, 8);
  assert.ok(mp.validRoomCode(code));
  assert.ok(/^[A-HJ-NP-Z2-9]{8}$/.test(code));
  assert.equal(mp.validRoomCode("12345678"), false);
  assert.equal(mp.validRoomCode("OOOOOO00"), false);
  assert.equal(mp.normalizePlayerName("  Ana   María  "), "Ana María");
  assert.equal(mp.normalizePlayerName("x".repeat(50)).length, 35);
  assert.equal(mp.validMode("realtime"), true);
  assert.equal(mp.validMode("async"), true);
  assert.equal(mp.validMode("other"), false);

  assert.equal(mp.mayStartRoom({
    phase: "waiting", hostUid: "host", players: [{}, {}]
  }, "host"), true);
  assert.equal(mp.mayStartRoom({
    phase: "waiting", hostUid: "guest", players: [{}, {}]
  }, "host"), false);
  assert.equal(mp.mayStartRoom({
    phase: "waiting", hostUid: "host", players: [{}]
  }, "host"), false);
  assert.equal(mp.mayStartRoom({
    phase: "playing", hostUid: "host", players: [{}, {}]
  }, "host"), false);

  assert.equal(mp.mayExpireAnswer({
    mode: "realtime", phase: "answer", deadline: 100, now: 100,
    responderUid: "answering-player", uid: "answering-player"
  }), true);
  assert.equal(mp.mayExpireAnswer({
    mode: "realtime", phase: "answer", deadline: 100, now: 101,
    responderUid: "answering-player", uid: "other-player"
  }), false);
  assert.equal(mp.mayExpireAnswer({
    mode: "async", phase: "answer", deadline: 100, now: 101,
    responderUid: "answering-player", uid: "answering-player"
  }), false);
  assert.equal(mp.mayExpireAnswer({
    mode: "realtime", phase: "answer", deadline: 100, now: 99,
    responderUid: "answering-player", uid: "answering-player"
  }), false);
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const deterministic = { getRandomValues(bytes) { bytes.fill(31); return bytes; } };
  assert.equal(mp.createRoomCode(deterministic), alphabet[31].repeat(8));
  console.log("Multijugador: códigos, nombres, modalidades y permisos de inicio correctos.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
