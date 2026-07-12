import { AuthenticationMethod } from "./authentication-method";

export class AuthenticationService{
    login(AuthenticationMethod: AuthenticationMethod): void{
        AuthenticationMethod.login;
    }
}