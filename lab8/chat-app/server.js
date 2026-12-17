const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { WebSocketServer, WebSocket } = require("ws");

const PORT = 3000;
const publicDir = path.join(__dirname, "public");
const messages = [];
const waiting = [];
let nextId = 1;

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

function json(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function removeWaiting(res) {
  const index = waiting.findIndex(item => item.res === res);
  if (index !== -1) waiting.splice(index, 1);
}

function addMessage(text) {
  const message = { id: nextId++, text, time: new Date().toLocaleTimeString("ru-RU") };
  messages.push(message);

  for (const item of waiting.splice(0)) {
    if (!item.res.writableEnded) json(item.res, 200, [message]);
  }

  const data = JSON.stringify(message);
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) client.send(data);
  });
  return message;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/api/messages") {
    return json(res, 200, messages);
  }

  if (req.method === "GET" && url.pathname === "/api/poll") {
    const lastId = Number(url.searchParams.get("lastId") || 0);
    const fresh = messages.filter(message => message.id > lastId);
    if (fresh.length) return json(res, 200, fresh);
    waiting.push({ res, lastId });
    res.on("close", () => removeWaiting(res));
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/messages") {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 10000) {
        res.writeHead(413);
        res.end("Слишком большой запрос");
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        const parsed = JSON.parse(body);
        const text = typeof parsed.text === "string" ? parsed.text.trim() : "";
        if (!text) return json(res, 400, { error: "Введите текст сообщения" });
        return json(res, 201, addMessage(text));
      } catch {
        return json(res, 400, { error: "Некорректный JSON" });
      }
    });
    return;
  }

  if (req.method === "GET") {
    const requested = url.pathname === "/" ? "ajax.html" : path.basename(url.pathname);
    const file = path.join(publicDir, requested);
    fs.readFile(file, (error, content) => {
      if (error) {
        res.writeHead(404);
        return res.end("Not found");
      }
      res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" });
      res.end(content);
    });
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

const wss = new WebSocketServer({ server });
wss.on("connection", socket => {
  socket.on("message", data => {
    try {
      const parsed = JSON.parse(data.toString());
      const text = typeof parsed.text === "string" ? parsed.text.trim() : "";
      if (text) addMessage(text);
    } catch {
      socket.send(JSON.stringify({ error: "Некорректный JSON" }));
    }
  });
});

server.listen(PORT, () => console.log(`Сервер: http://localhost:${PORT}`));
