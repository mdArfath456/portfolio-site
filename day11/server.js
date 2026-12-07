const http = require("http");
const moment = require("moment");

const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, "http://localhost").pathname;
    const pages = {
        "/": "Welcome to My First Node.js Server",
        "/about": "About Page",
        "/contact": "Contact Page"
    };
    const page = pages[pathname];

    if (page) {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end(page);
        return;
    }

    if (pathname === "/time") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end(moment().format("MMMM Do YYYY, h:mm:ss a"));
        return;
    }

    if (pathname === "/api") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({
            message: "Hello from My First Node.js Server",
            success: true
        }));
        return;
    }

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Page not found");
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
