const http = require("http");

const PORT = process.env.PORT || 3000;

function getHealthStatus() {
  return {
    status: "ok",
    service: "nodejs-demo-app"
  };
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(getHealthStatus()));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Hello from nodejs-demo-app CI/CD!");
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

module.exports = { server, getHealthStatus };