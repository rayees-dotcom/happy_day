const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = process.env.PORT || 3000;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/x-m4v",
  ".ogg": "video/ogg"
};

http.createServer((req, res) => {
  let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";

  if (urlPath === "/api/photos" || urlPath === "/api/videos") {
    const isVideo = urlPath === "/api/videos";
    const dir = path.join(root, isVideo ? "videos" : "photos");
    const re = isVideo ? /\.(mp4|webm|mov|m4v|ogg)$/i : /\.(png|jpe?g|webp|gif|svg|avif)$/i;
    fs.readdir(dir, (err, files) => {
      const items = (err ? [] : files).filter((f) => re.test(f)).sort();
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(items));
    });
    return;
  }
  const file = path.join(root, path.normalize(urlPath).replace(/^([\\/])+/, ""));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(data);
  });
}).listen(port, () => console.log(`Rizaabiii's World running at http://localhost:${port}`));
