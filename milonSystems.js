const fs = require("fs-extra");
const path = require("path");

const FILE = path.join(__dirname, "..", "milon.json");

function readConfig() {
  return fs.readJsonSync(FILE, { throws: false }) || {};
}
function writeConfig(data) {
  fs.writeJsonSync(FILE, data, { spaces: 2 });
}
function groupSettings(threadID) {
  const data = readConfig();
  return data.groups?.[String(threadID)] || data.defaults || {};
}
function setGroupSetting(threadID, key, value) {
  const data = readConfig();
  data.groups = data.groups || {};
  const id = String(threadID);
  data.groups[id] = data.groups[id] || {};
  data.groups[id][key] = value;
  writeConfig(data);
  return data.groups[id];
}
function isBotEnabled(threadID) { return groupSettings(threadID).botEnabled !== false; }
function isUnprefixEnabled(threadID) { return groupSettings(threadID).unprefix === true; }
function isWelcomeEnabled(threadID) { return groupSettings(threadID).welcomeEnabled !== false; }

module.exports = {
  readConfig, writeConfig, groupSettings, setGroupSetting,
  isBotEnabled, isUnprefixEnabled, isWelcomeEnabled
};
