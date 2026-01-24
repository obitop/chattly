import { DataSource } from "typeorm";
import { User } from "./entities/user.ts";

const dataSource = new DataSource({
	database: "primary.sqlite",
	type: "better-sqlite3",
	synchronize: true,
	entities: ["./src/database/entities/*"],
	logging: true,
});

dataSource
	.initialize()
	.then(() => {
		console.log("connected to db successfully");
	})
	.catch(() => {
		console.log("failed to connect to db");
	});

export const userRepo = dataSource.getRepository(User);
