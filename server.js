const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

// route -> file in views/
const pages = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
};

function sendFile(res, filePath, contentType, status = 200) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 - Internal Server Error');
      return;
    }
    res.writeHead(status, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  const url = new URL(req.url, `http://${req.headers.host}`);
  const route = url.pathname;

  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', 'Allow': 'GET' });
    res.end('405 - Method Not Allowed');
    return;
  }

  if (route === '/style.css') {
    sendFile(res, path.join(__dirname, 'public', 'style.css'), 'text/css; charset=utf-8');
  } else if (pages[route]) {
    sendFile(res, path.join(__dirname, 'views', pages[route]), 'text/html; charset=utf-8');
  } else {
    sendFile(res, path.join(__dirname, 'views', '404.html'), 'text/html; charset=utf-8', 404);
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
