const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
        <h1>Hello World!</h1>
        <h2>Welcome to my Node.js application</h2>
        <p>Built using GitHub Actions and Docker.</p>
    `);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});