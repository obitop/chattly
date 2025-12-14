const { Chalk } = require("chalk");

const chalk = new Chalk();

const broadcast = (connections, message, exception) => {
	console.log("message: ", message);

	connections.forEach((conn) => {
		if (conn != exception) conn.sendJson(message);
	});
};

function greetConnection(conn) {
	conn.sendJson({
		name: "server",
		msg: chalk.redBright("Welcome to the server"),
	});
	conn.sendJson({
		name: "server",
		msg: chalk.redBright("Please login using /login"),
	});
}

module.exports = { greetConnection, broadcast };
