
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const server = http.createServer((req, res) => {

    let filePath = path.join(
        __dirname,
        "Public",
        req.url === "/" ? "index.html" : req.url
    );

    const ext = path.extname(filePath);

    const contentTypes = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript"
    };

    fs.readFile(filePath, (error, content) => {

        if (error) {
            res.writeHead(404);
            res.end("404 - File Not Found");
        } else {
            res.writeHead(200, {
                "Content-Type": contentTypes[ext] || "text/plain"
            });

            res.end(content);
        }

    });

});

server.listen(PORT, () => {
    console.log(`Website running at http://localhost:${PORT}`);
});
