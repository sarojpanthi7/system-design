import { AuthenticationMethod } from "./authentication-method";

export class GoogleAuth implements AuthenticationMethod{
    login(method: string): void {
        console.log(`Trying to login with googole`);
    }
}