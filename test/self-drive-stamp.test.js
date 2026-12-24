const test = require("node:test");
const assert = require("node:assert/strict");
const { stampCommand } = require("../app/self-drive-stamp");
const { local } = require("../app/commands");
const now = new Date(2026, 0, 2, 3, 4);

test("insert date", () => assert.deepEqual(stampCommand(" Insert Date ", now), { action: "type", text: "2026-01-02" }));
test("insert time", () => assert.deepEqual(stampCommand("insert time", now), { action: "type", text: "03:04" }));
test("insert date and time", () => assert.deepEqual(stampCommand("insert date and time", now), { action: "type", text: "2026-01-02 03:04" }));
test("literal text is not a stamp", () => assert.equal(stampCommand("type insert date", now), null));
test("local routes a stamp", () => assert.equal(local("insert time", "en", "win32").action, "type"));
test("local preserves literal typing", () => assert.deepEqual(local("type insert date", "en", "win32"), { action: "type", text: "insert date" }));