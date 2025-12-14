const { WebSocketServer } = require("ws");
const { Chalk } = require("chalk");
const express = require("express");

const app = express();
const chalk = new Chalk();

const wss = new WebSocketServer({ port: 2000 });

const connections = [];
const connectionNames = new Map();

const broadcast = (message, exception) => {
	console.log("message: ", message);

	connections.forEach((conn) => {
		if (conn != exception) conn.sendJson(message);
	});
};

wss.on("connection", (conn, req) => {
	connections.push(conn);

	conn.sendJson = (obj) => {
		conn.send(JSON.stringify(obj));
	};

	conn.sendJson({
		name: "server",
		msg: chalk.redBright("Welcome to the server"),
	});
	conn.sendJson({
		name: "server",
		msg: chalk.redBright("Please login using /login"),
	});

	conn.on("message", (idata) => {
		if (!idata) return;
		let data = JSON.parse(idata.toString());

		const client = connectionNames.get(conn);

		console.log(client);

		const type = data.type;
		switch (type) {
			case "login":
				// connections.push(conn);
				connectionNames.set(conn, {
					name: data.name,
					messageCount: 0,
				});

				broadcast(
					{ name: "server", msg: `${data.name} just joined` },
					conn
				);

				conn.sendJson({ name: "server", msg: "Successfull login" });
				break;

			case "chat":
				const name = client ? client.name : "Anonymous";
				const message = { name: name, msg: data.msg };

				broadcast(message, conn);

			default:
				break;
		}
	});

	conn.on("close", () => {
		conn.send("Goodbye glad to have you");
	});
});

console.log("WebSocket starting at 2000");

app.get("/connections", (req, res) => {
	const names = Object.keys(connections);

	console.log(connectionNames.size);

	res.json(connectionNames.size);
});

app.listen(4000, (err) => {
	console.log("Info server listening on 4000");
});
