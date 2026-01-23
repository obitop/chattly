import { MyJwtPayload } from "@/interfaces/MyJwtPayload.ts";
import  jwt from "jsonwebtoken";

export default (payload: MyJwtPayload): string => {
	const SECRET = "verystrongsecretdamn";
	return jwt.sign(payload, SECRET);
};
