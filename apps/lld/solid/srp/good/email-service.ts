export class emailService{
    sendWelcomeEmail(email: string): void {
        console.log(`Sending welcome email to user xx`);
    }
    sendOtp(email:string, otp:string): void{
        console.log(`Sending OTP: ${otp} to ${email}`);
    }
}