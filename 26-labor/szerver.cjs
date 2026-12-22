const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const vezerlo = require("./vezerlo.cjs");
const gep = "127.0.0.1";
const oldal = "http://127.0.0.1:8126";
const fajlok = new Map([["/","index.html"],["/index.html","index.html"],
  ["/nezet.js","nezet.js"],["/stilus.css","stilus.css"]]);
const tipus = {".js":"text/javascript",".html":"text/html",".css":"text/css"};
function indit(port,kezelo) {
  const szerver = http.createServer((req,res)=>{
    res.setHeader("Cache-Control","no-store");
    if (req.headers.host !== gep+":"+port) {res.writeHead(403);return res.end();}
    kezelo(req,res);
  });
  szerver.on("error",e=>{console.error(port,e.message);process.exit(1)});
  szerver.listen(port,gep,()=>console.log("http://"+gep+":"+port+"/"));
}
indit(8126,(req,res)=>{
  const nev = fajlok.get(req.url);
  if (!nev) {res.writeHead(404);return res.end();}
  res.setHeader("Content-Type",tipus[path.extname(nev)]+"; charset=utf-8");
  res.end(fs.readFileSync(path.join(__dirname,nev)));
});
indit(8127,(req,res)=>{
  res.on("finish",()=>console.log(req.method,req.url,res.statusCode));
  if (req.url === "/cors-proba" && req.method === "GET") {
    res.writeHead(200,{"Content-Type":"application/json"});
    return res.end('{"proba":true}');
  }
  res.setHeader("Vary","Origin");
  if (req.headers.origin === oldal) res.setHeader("Access-Control-Allow-Origin",oldal);
  else if (req.headers.origin || req.method !== "GET") {
    res.writeHead(403);return res.end();
  }
  if (req.method === "OPTIONS") {
    res.writeHead(204,{"Access-Control-Allow-Methods":"GET, POST, PATCH, DELETE",
      "Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"0"});
    return res.end();
  }
  vezerlo(req,res);
});
console.log("Felület: "+oldal+"/   Leállítás: Ctrl+C");
