import { emailService } from "./email-service";
import { LoggerService } from "./logger-service";
import { otpService } from "./otp-service";
import { passwordValidator } from "./password-validator";
import { userRepository } from "./user-repository";

export class RegistrationService {
  private passwordValidator: passwordValidator;
  private userRepository: userRepository;
  private otpService: otpService;
  private emailService: emailService;
  private loggerService: LoggerService;

  constructor() {
    this.passwordValidator = new passwordValidator();
    this.userRepository = new userRepository();
    this.otpService = new otpService();
    this.emailService = new emailService();
    this.loggerService = new LoggerService();
  }

  register(
    name: string,
    email: string,
    password: string,
  ): void {
    const isValid = this.passwordValidator.validate(password);

    if (!isValid) {
      throw new Error('Password is invalid.');
    }

    this.userRepository.save(name, email, password);

    const otp = this.otpService.generateOtp();

    this.emailService.sendWelcomeEmail(email);
    this.emailService.sendOtp(email, otp);

    this.loggerService.log(`${name} registered successfully.`);
  }
}