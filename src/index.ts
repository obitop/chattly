import { createServer, Server } from "http";
import startWebSocket from "./wss/index.ts";
import express from "express";

const app = express();

app.get("/", (req, res) => {
	console.log("hello");
	res.end();
});
const server = createServer(app);
startWebSocket(server);

const PORT = 4000;

server.listen(PORT, () => {
	console.info("server listening on ", PORT);
});
