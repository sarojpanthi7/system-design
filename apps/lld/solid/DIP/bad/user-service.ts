import { EmailService } from "./email-service";

class UserService{
    emailService = new EmailService();

    register(): void{
        this.emailService.sendWelcomeEmail();
        //This is bad practice
        //on register just send the email service, it is directly using email service
        //if later company decides to move to new email provider like AWS SES
        //Migration will require the change of this user-service.
        //UserService knows exactly which email provider exists. That's not its job.
        //Its responsibility is to Register users.
    }
}