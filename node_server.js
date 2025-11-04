// Minimal Node.js server to serve static MST files (run: node node_server.js)
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const ROOT = path.join(__dirname);

function serveFile(file, res){
  fs.readFile(file, (err, data) => {
    if(err){ res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200);
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let urlPath = req.url === '/' ? '/Homepage.html' : req.url;
  const filePath = path.join(ROOT, urlPath);
  serveFile(filePath, res);
});

server.listen(PORT, () => console.log(`Static server running on http://localhost:${PORT}`));
