// const { Server } = require("socket.io");
const express = require("express");
const { createServer } = require("node:http");

const app = express();
const server = createServer(app);

app.get("/", (req, res) => {
	res.send("<h1>Hello</h1>");
});

server.listen(3000, () => {
	console.log(`Listening on \u001b]8;;${"http://localhost:3000"}\u001b\\${"localhost:3000"}\u001b]8;;\u001b\\`)
});
