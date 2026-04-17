// const { Server } = require("socket.io");
const express = require("express");
const { createServer } = require("node:http");

const app = express();
const server = createServer(app);

app.get("/", (req,res) => {
    res.send("")
})
