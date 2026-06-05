export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
}
export interface UserPayload {
    sub: string;
    email: string;
    name: string;
}
