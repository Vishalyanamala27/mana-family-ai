const test = require("node:test");
const assert = require("node:assert/strict");
const L = require("../logic.js");

const DAY = L.DAY_MS;
const NOW = new Date("2026-12-25T12:00:00+05:30").getTime();

test("phone normalization and links", () => {
  assert.equal(L.normalizePhone("+91 98-7654 3210"), "+919876543210");
  assert.equal(L.telLink("+91 98765 43210"), "tel:+919876543210");
  assert.equal(L.phoneDigits("9876543210"), "919876543210");
  assert.equal(L.phoneDigits("09876543210"), "919876543210");
  assert.equal(
    L.whatsappLink("9876543210", "Hi Amma!"),
    "https://wa.me/919876543210?text=Hi%20Amma!"
  );
});

test("due status: never, due, ok", () => {
  assert.equal(L.dueStatus({ callEveryDays: 3, lastCalledAt: null }, NOW).state, "never");
  assert.equal(L.dueStatus({ callEveryDays: 3, lastCalledAt: NOW - 3 * DAY }, NOW).state, "due");
  const ok = L.dueStatus({ callEveryDays: 3, lastCalledAt: NOW - 1 * DAY }, NOW);
  assert.equal(ok.state, "ok");
  assert.equal(ok.dueIn, 2);
  assert.equal(L.isDue({ callEveryDays: 2, lastCalledAt: NOW - 5 * DAY }, NOW), true);
});

test("urgency sort puts never-called and most overdue first", () => {
  const members = [
    { name: "Ok", callEveryDays: 7, lastCalledAt: NOW - DAY },
    { name: "Due", callEveryDays: 2, lastCalledAt: NOW - 4 * DAY },
    { name: "Never", callEveryDays: 3, lastCalledAt: null }
  ];
  assert.deepEqual(L.sortByUrgency(members, NOW).map((m) => m.name), ["Never", "Due", "Ok"]);
});

test("streak counts consecutive days ending today or yesterday", () => {
  const log = [
    { at: NOW }, { at: NOW - DAY }, { at: NOW - 2 * DAY }, { at: NOW - 5 * DAY }
  ];
  assert.equal(L.callStreak(log, NOW), 3);
  assert.equal(L.callStreak([{ at: NOW - DAY }, { at: NOW - 2 * DAY }], NOW), 2);
  assert.equal(L.callStreak([], NOW), 0);
  assert.equal(L.callsThisWeek(log, NOW), 4);
});

test("member validation", () => {
  assert.equal(L.validateMember({ name: "Amma", phone: "+919876543210", callEveryDays: 3 }).ok, true);
  const bad = L.validateMember({ name: "", phone: "123", callEveryDays: 0 });
  assert.equal(bad.ok, false);
  assert.deepEqual(bad.errors.sort(), ["callEveryDays", "name", "phone"]);
});

test("memory validation requires a member name and a short note", () => {
  assert.equal(L.validateMemory({ memberName: "Amma", text: "Told me about the garden." }).ok, true);
  assert.deepEqual(L.validateMemory({ memberName: "  ", text: "Hi" }).errors, ["memberName"]);
  assert.deepEqual(L.validateMemory({ memberName: "Amma", text: "   " }).errors, ["text"]);
  assert.deepEqual(
    L.validateMemory({ memberName: "Amma", text: "x".repeat(L.MEMORY_MAX_TEXT + 1) }).errors,
    ["text"]
  );
  assert.equal(L.createMemory({ memberName: "", text: "" }, NOW, "m1"), null);
});

test("createMemory trims and snapshots the member name", () => {
  const mem = L.createMemory(
    { memberId: "demo-amma", memberName: "  Amma ", text: "  Knee is better now. " },
    NOW,
    "mem-1"
  );
  assert.deepEqual(mem, {
    id: "mem-1",
    memberId: "demo-amma",
    memberName: "Amma",
    text: "Knee is better now.",
    createdAt: NOW
  });
});

test("sortMemories is newest-first, drops invalid entries, does not mutate", () => {
  const input = [
    { id: "a", memberName: "Amma", text: "Oldest", createdAt: NOW - 2 * DAY },
    { id: "bad", memberName: "", text: "No name", createdAt: NOW },
    { id: "c", memberName: "Nanna", text: "Newest", createdAt: NOW },
    { id: "b", memberName: "Chelli", text: "Middle", createdAt: NOW - DAY },
    null
  ];
  assert.deepEqual(L.sortMemories(input).map((m) => m.id), ["c", "b", "a"]);
  assert.equal(input[0].id, "a"); // original order untouched
  assert.deepEqual(L.sortMemories("nope"), []);
  assert.deepEqual(L.removeMemory(input, "b").map((m) => m.id), ["a", "bad", "c"]);
});

test("fallback starters are localized and personalized", () => {
  assert.match(L.fallbackStarter({ name: "Amma" }, "en", 0), /Amma/);
  assert.match(L.fallbackStarter({ name: "అమ్మ" }, "te", 1), /అమ్మ/);
  assert.match(L.fallbackStarter({ name: "माँ" }, "hi", 2), /माँ/);
  assert.equal(L.initials("Vishal Yanamala"), "VY");
});
