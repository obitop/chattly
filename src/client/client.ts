import { Chalk } from "chalk";
import { stdin, stdout } from "process";
import { createInterface, moveCursor } from "readline";
import { io } from "socket.io-client";

const chalk = new Chalk();
const rl = createInterface(stdin, stdout);

const conn = io("http://localhost:4000");
const authConn = io("http://localhost:4000/auth");

let myUserName: string;
let token: string;

function writeTerminal(data: string) {
	// Terminal adjusting
	stdout.write("\x1b[2K");
	console.log("\n");
	moveCursor(stdout, 0, -2);

	console.log(data);

	void askQuestion();
}

conn.on("set name", ({ username }) => {
	myUserName = username;
});

conn.on("server message", ({ data }) => {
	writeTerminal(`${chalk.red("[SERVER]")} --> ${data.msg}`);
});

conn.on("chat message", (message) => {
	writeTerminal(`${chalk.magenta(message.sender)} ~> ${message.content}`);
});

rl.setPrompt(chalk.green("@you ~> "));

rl.on("line", (input) => {
	if (!input) return;
	if (input.charAt(0) === "/") {
		let inputs = input.split(" ");
		let command = inputs[0]?.slice(1);

		switch (command) {
			case "login":
				authConn.timeout(10_000).emit(
					"login",
					{
						username: inputs[1]!.split("@")[0],
						password: inputs[1]!.split("@")[1],
					},
					(err: any, response: any) => {
						if (err) {
							console.log("error loggin in");
						}

						if (response.status !== "ok") {
							writeTerminal(response.message);
						} else {
							writeTerminal(response);
							myUserName = response.user.username;
							token = response.token;

							rl.setPrompt(chalk.green(`@${myUserName} ~> `));
						}
					},
				);

				break;

			case "signup":
				const [username, password] = inputs[1]!.split("@");
				if (!username || !password) {
					console.log("no username or password, failed!");
					break;
				}

				authConn
					.timeout(10_000)
					.emit(
						"signup",
						{ username, password },
						(err: any, response: any) => {
							if (err) console.log("error signing up");
							else {
								console.log(response);
								myUserName = response.user.username;
								token = response.token;
								rl.setPrompt(`@${chalk.green(myUserName)} ~> `);
							}
						},
					);
			default:
				break;
		}
		void askQuestion();
	} else {
		conn.emit("chat message", {
			token,
			sender: myUserName,
			content: input,
		});
		rl.prompt();
	}
});

async function askQuestion() {
	rl.prompt();
}

// void askQuestion();
