const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const tipusok = new Map([
  ["index.html","text/html"], ["stilus.css","text/css"],
  ["keptar.js","text/javascript"], ["kepek.json","application/json"]
]);
http.createServer((req,res) => {
  const nev = req.url.split("?")[0].slice(1) || "index.html";
  res.setHeader("Cache-Control", "no-store");
  if (!tipusok.has(nev)) {
    res.writeHead(404, {"Content-Type":"text/plain; charset=utf-8"});
    return res.end("A kért fájl nem található.");
  }
  fs.readFile(path.join(__dirname,nev),(hiba,adat) => {
    res.writeHead(hiba ? 500 : 200, {"Content-Type":tipusok.get(nev)+"; charset=utf-8"});
    res.end(hiba ? "Olvasási hiba" : adat);
  });
}).listen(8121,"127.0.0.1",()=>console.log("http://127.0.0.1:8121/  –  Leállítás Ctrl+C"));
