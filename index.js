/**
 * MILON BOT B2 bootstrap scaffold.
 * This is NOT a replacement for GoatBot B2's original login/event runtime.
 * Integrate the exported system helpers with your existing GoatBot B2 source.
 */
const systems = require("./utils/milonSystems");

console.log("MILON BOT B2 system scaffold loaded.");
console.log("Bot enabled:", systems.isBotEnabled());
console.log("Unprefix enabled:", systems.isUnprefixEnabled());
console.log("Welcome enabled:", systems.isWelcomeEnabled());

module.exports = systems;
