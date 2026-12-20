console.log("process.type:", process.type);
if (process.type === 'browser') {
  const {app} = require("electron");
  console.log("app ready?", app.isReady());
  app.whenReady().then(() => { console.log("app ready!"); app.quit(); });
} else {
  console.log("NOT in browser process, process.type:", process.type);
  process.exit(1);
}
