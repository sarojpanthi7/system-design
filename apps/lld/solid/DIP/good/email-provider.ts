export interface EmailProvider{
    sendWelcomeEmail(
        to: string,
        subject: string,
        body:string
    ): void;
}