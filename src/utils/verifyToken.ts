import { MyJwtPayload } from "@/interfaces/MyJwtPayload.ts";
import jwt from "jsonwebtoken";

export default (token: string): MyJwtPayload => {
	const SECRET = "verystrongsecretdamn";
	const payload = jwt.verify(token, SECRET) as MyJwtPayload;
	return payload;
};
