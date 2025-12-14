const { WebSocket } = require("ws");
const { createInterface, clearLine, moveCursor } = require("readline");
const { stdout, stdin } = require("process");
const { Chalk } = require("chalk");
const { question } = require("readline-sync");
const prompts = require("@inquirer/prompts");
const { pbkdf2Sync } = require("crypto");

const chalk = new Chalk();
const rl = createInterface(stdin, stdout);

const conn = new WebSocket("ws://localhost:2000");

conn.sendJson = (data) => {
	conn.send(JSON.stringify(data));
};

conn.on("message", (data) => {
	const incoming = JSON.parse(data.toString());

	// Terminal adjusting
	stdout.write("\x1b[2K");
	console.log("\n");
	moveCursor(stdout, 0, -2);

	if (incoming.name === "server") {
		console.log(`${chalk.red("[SERVER]")} --> ${incoming.msg}`);
	} else {
		console.log(chalk.cyanBright(`@${incoming.name} ~> `), incoming.msg);
	}
	askQuestion();
});

rl.setPrompt(chalk.green("@you ~> "));

rl.on("line", (input) => {
	if (input.charAt(0) === "/") {
		const command = input.split(" ")[0].slice(1);

		switch (command) {
			case "login":
				conn.sendJson({
					type: "login",
					name: input.split(" ").slice(1)[0],
				});

				rl.setPrompt(
					chalk.green(`@${input.split(" ").slice(1)[0]} ~> `)
				);
				rl.prompt();
				break;

			default:
				break;
		}
	} else {
		conn.sendJson({ type: "chat", msg: input });
		rl.prompt();
	}
});

async function askQuestion() {
	rl.prompt();
}
// conn.on("open", askQuestion);

// async function getInput() {
// 	const inp = await prompts.input({ message: chalk.green("~> ") });
// 	stdout.clearLine();

// 	conn.send(inp);

// 	getInput();
// }

// getInput();
// while (1) {
// 	const answer = question(chalk.green("~> "), { guide: true });

// 	conn.send(answer);
// }
