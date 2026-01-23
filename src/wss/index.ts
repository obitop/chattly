import { Server } from "node:http";
import { startIO } from "./server.ts";

function startWebSocket(app: Server) {
    startIO(app)
}

export default startWebSocket;