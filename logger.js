const logs = [];

function addLog(...args) {
  // accept several arguments (extra ones used to be silently dropped)
  const message = args
    .map((a) => (a instanceof Error ? a.message : String(a)))
    .join(" ");
  const time = new Date().toLocaleTimeString();
  const formatted = `[${time}] ${message}`;

  console.log(formatted); // still goes to Render logs

  logs.push(formatted);

  if (logs.length > 300) logs.shift();
}

function getLogs() {
  return logs;
}

module.exports = { addLog, getLogs };