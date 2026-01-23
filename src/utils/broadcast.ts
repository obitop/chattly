import { Socket } from "socket.io";
import { IMessage } from "../interfaces/IMessage.ts";
import { IChatMessage } from "@/interfaces/IChatMessage.ts";

export const broadcast = (
	connections: Socket[],
	exception: Socket,
	message: IChatMessage,
) => {
	console.log(connections.length);
	connections.forEach((socket) => {
		if (socket == exception) {
			return;
		}
		socket.emit("chat message", message);
	});
};
