export interface IChatMessage {
    sender: string;
    token: string;
    content: string;
    time?: number;
}