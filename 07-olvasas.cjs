const fs = require("node:fs");
const fd = fs.openSync(__filename, "r");
const buf = Buffer.alloc(8);
try {
  for (let i = 0; i < 3; i++) {
    const n = fs.readSync(fd, buf, 0, buf.length, null);
    if (n === 0) break;
    console.log(n, JSON.stringify(buf.toString("utf8", 0, n)));
  }
} finally {
  fs.closeSync(fd);
}
