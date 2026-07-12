import { AuthenticationMethod } from "./authentication-method";

export class EmailAuth implements AuthenticationMethod{
    login(method: string): void {
        console.log(`Trying to login via Email`);
    }
}