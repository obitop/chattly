import { WebSocket } from "ws";

declare module 'ws' {
    interface WebSocket { 
        sendJson: (object) => void
    }
}

export type myWebSocket = WebSocket