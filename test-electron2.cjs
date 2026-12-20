console.log("process.type:", process.type);
console.log("process.versions.electron:", process.versions.electron);
console.log("process.versions.node:", process.versions.node);
const e = require('electron');
console.log("typeof require('electron'):", typeof e);
console.log("typeof e.app:", typeof e.app);
if (e.app) {
  e.app.whenReady().then(() => { console.log("READY!"); e.app.quit(); });
} else {
  process.exit(1);
}
