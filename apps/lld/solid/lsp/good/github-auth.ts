import { AuthenticationMethod } from "./authentication-method";

export class GithubAuth implements AuthenticationMethod{
    login(method: string): void {
        console.log(`Trying to login via Github`);
    }
}