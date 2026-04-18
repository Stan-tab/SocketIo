const express = require("express");
const { createServer } = require("node:http");
const { join } = require("node:path");
const { Server } = require("socket.io");
const { PrismaPg } = require("@prisma/adapter-pg");
const { PrismaClient } = require("./generated/prisma/client.js");
require("dotenv/config");

const app = express();
const server = createServer(app);
const public = `${__dirname}/public`;
const io = new Server(server);
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

app.use(express.static(public));

app.get("/", (req, res) => {
	res.sendFile(join(public, "index.html"));
});

io.on("connection", async (socket) => {
	console.log("A user connected");
	socket.on("disconnect", () => {
		console.log("user disconnected");
	});
	socket.on("chat message", async (msg, clientOffset, callback) => {
		let result;
		try {
			result = await prisma.messages.create({
				data: { content: msg, client_offset: clientOffset },
			});
		} catch (e) {
			if (e.code == "P2002") {
				callback();
			} else {
				console.log(e);
			}
			return;
		}
		console.log("message: %s", msg);
		io.emit("chat message", msg, result.id);
		callback();
	});
	if (!socket.recovered) {
		let res;
		try {
			res = await prisma.messages.findFirst({
				where: { id: { gt: socket.handshake.auth.serverOffset || 0 } },
			});
			socket.emit("chat message", res.content, res.id);
		} catch (e) {}
	}
});

server.listen(3000, () => {
	console.log(
		`Listening on \u001b]8;;${"http://localhost:3000"}\u001b\\${"localhost:3000"}\u001b]8;;\u001b\\`
	);
});
