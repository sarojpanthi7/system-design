import { EmailProvider } from "./email-provider";

export class ResendProvider implements EmailProvider{
    sendWelcomeEmail(to: string, subject: string, body: string): void {
        console.log(`Sending email to: ${to} via Resend with subject: ${subject} and body: ${body}`);
    }
}