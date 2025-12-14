const { broadcast } = require("./utils");

module.exports = messageListener = (conn, connections, clients) => {
	return (idata) => {
		if (!idata) return;
		let data = JSON.parse(idata.toString());

		const client = clients.get(conn);

		console.log(client);

		const type = data.type;
		switch (type) {
			case "login":
				// connections.push(conn);
				clients.set(conn, {
					name: data.name,
					messageCount: 0,
				});

				broadcast(
					connections,
					{ name: "server", msg: `${data.name} just joined` },
					conn
				);

				conn.sendJson({ name: "server", msg: "Successfull login" });
				break;

			case "chat":
				const name = client ? client.name : "Anonymous";
				const message = { name: name, msg: data.msg };

				broadcast(connections, message, conn);

			default:
				break;
		}
	};
};
