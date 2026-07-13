import { EmailProvider } from "./email-provider";

export class SMTPEmailProvider implements EmailProvider{
    sendWelcomeEmail(to: string, subject: string, body: string): void {
        console.log(`Sending email to: ${to} via SMTP with subject: ${subject} and body: ${body} `);
    }
}