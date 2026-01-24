import { userRepo } from "@/database/db.ts";
import { ISignUpPayload } from "@/interfaces/ISignUpPayload.ts";
import signToken from "@/utils/signToken.ts";
import { Namespace, Socket } from "socket.io";

export function mountAuthNpsHandlers(authNps: Namespace, socket: Socket) {
	async function signUpHandler(payload: ISignUpPayload, callback: Function) {
		console.log("Paylaod: ", payload);
		const { username, password } = payload;

		const newuser = userRepo.create({
			username: username,
			password: password,
		});

		await userRepo.save(newuser);
		const token = signToken({ userId: newuser.id, username });

		callback({ status: "ok", token, user: newuser });
	}

	async function logInHandler(payload: ISignUpPayload, callback: Function) {
		const { username, password } = payload;

		const user = await userRepo.findOneBy([{ username, password }]);
		if (!user) {
			callback({ status: "fail", message: "wrong username or password" });
			return;
		}

		const token = signToken({ userId: user.id, username: user.username });
		callback({ status: "ok", token, user });
	}

	socket.on("signup", signUpHandler);
	socket.on("login", logInHandler);
}
