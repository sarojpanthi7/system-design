import { AuthenticationMethod } from "./authentication-method";

export class GuestAuth implements AuthenticationMethod{
    login(): void{
        throw new Error(`Guest cannot login`);
    }
}