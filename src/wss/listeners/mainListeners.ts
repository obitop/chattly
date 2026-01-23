import { userRepo } from "@/database/db.ts";
import { User } from "@/database/entities/user.ts";
import { IChatMessage } from "@/interfaces/IChatMessage.ts";
import { IMessage } from "@/interfaces/IMessage.ts";
import { broadcast } from "@/utils/broadcast.ts";
import verifyToken from "@/utils/verifyToken.ts";
import { Server, Socket } from "socket.io";

function mountMainListeners(
	io: Server,
	socket: Socket,
	connections: Socket[],
	clients: Map<Socket, User>,
) {
	socket.on("chat message", (chatMessage: IChatMessage) => {
		if (chatMessage.token) {
			const payload = verifyToken(chatMessage.token);
			// const user = userRepo.findOneBy({ id: payload.id });

			chatMessage.sender = payload.username;
		}

		socket.broadcast.emit("chat message", chatMessage);
	});
}

export default mountMainListeners;
