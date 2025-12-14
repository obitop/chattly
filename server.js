const { WebSocketServer } = require("ws");
const { Chalk } = require("chalk");
const { broadcast, greetConnection } = require("./utils");

const express = require("express");
const messageListener = require("./messageListener");

const app = express();
const chalk = new Chalk();

const WSPORT = 2000;

const wss = new WebSocketServer({ port: WSPORT });

let connections = [];
const clients = new Map();

wss.on("connection", (conn, req) => {
	connections.push(conn);

	conn.sendJson = (obj) => {
		conn.send(JSON.stringify(obj));
	};

	greetConnection(conn);

	conn.on("message", messageListener(conn, connections, clients));

	conn.on("close", () => {
		connections = connections.filter((val) => val != conn);
		clients.delete(conn);
		conn.send("Goodbye glad to have you");
	});
});

wss.on("listening", () => {
	console.info("Web Socket listening on ", WSPORT);
});

wss.on("close", () => {
	console.info("Web Socket is closing");
});

// Optional
app.get("/connections", (req, res) => {
	const names = Object.keys(connections);

	console.log(clients.size);

	res.json(clients.size);
});

module.exports = { app, wss };
