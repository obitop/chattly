import { userRepo } from "@/database/db.ts";
import { User } from "@/database/entities/user.ts";
import { randomBytes } from "node:crypto";
import { Server as httpServer } from "node:http";
import { Namespace, Server, Socket } from "socket.io";
import { mountAuthNpsHandlers } from "./listeners/authListener.ts";
import mountMainListeners from "./listeners/mainListeners.ts";

const connections: Socket[] = [];
const clients = new Map<Socket, User>();

function handleConnectedClient(io: Server, socket: Socket) {
	socket.emit("server message", { data: { msg: "Welcome To The server" } });
	socket.emit("server message", {
		data: {
			msg: "Please signup using this format: /signup username@password",
		},
	});

	const initial_name = `Anonymous${randomBytes(2).toString("hex")}`;
	const tempUser = userRepo.create({ username: initial_name });

	socket.emit("set name", { username: initial_name });

	clients.set(socket, tempUser);
	connections.push(socket);

	mountMainListeners(io, socket, connections, clients);
}

function handleAuthNsp(authNps: Namespace) {
	authNps.on("connection", (socket) => {
		mountAuthNpsHandlers(authNps, socket);
	});
}

function handleIO(io: Server) {
	io.on("connection", (socket) => {
		console.log("Main Nps connection");
		handleConnectedClient(io, socket);
	});
}

export function startIO(app: httpServer) {
	const io = new Server(app, { connectionStateRecovery: {} });

	const authNsp = io.of("/auth");

	handleIO(io);
	handleAuthNsp(authNsp);
}
