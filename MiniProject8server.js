
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {

        res.statusCode = 200;
        res.end(`
            <h1>Welcome to My Node.js Server</h1>
            <p>Server is running successfully!</p>
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);

    }

    else if (req.url === '/about') {

        res.statusCode = 200;
        res.end(`
            <h1>About Us</h1>
            <p>This server is created using Node.js, By NIKHIL.M</p>
            <a href="/">Go Home</a>
        `);

    }

    else if (req.url === '/contact') {

        res.statusCode = 200;
        res.end(`
            <h1>Contact Us</h1>
            <p>Email: nikhilstu@example.com</p>
            <a href="/">Go Home</a>
        `);

    }

    else {

        res.statusCode = 404;
        res.end(`
            <h1>404 - Page Not Found</h1>
            <a href="/">Go Home</a>
        `);

    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("Press Ctrl + C to stop the server.");
});
