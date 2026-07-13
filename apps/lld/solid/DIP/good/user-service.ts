import { EmailProvider } from "./email-provider";

export class UserService{
    constructor(
        private emailProvider: EmailProvider
    ) {}

    register(email: string){
        //save to db logic
        let subject: string = "Welcome to our platform";
        let body: string = "This is body of an email";
        this.emailProvider.sendWelcomeEmail(email, subject, body);
    }
}