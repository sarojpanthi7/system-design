class UserService {
  registerUser(
    name: string,
    email: string,
    password: string,
  ): void {
    console.log('Starting user registration...');

    this.validatePassword(password);

    this.generateOtp();

    this.saveUser(name, email);

    this.sendWelcomeEmail(email);

    this.logRegistration(name);

    console.log('Registration completed successfully.');
  }

  saveUser(name: string, email: string): void {
    console.log('Saving user to database...');
    console.log(`Name  : ${name}`);
    console.log(`Email : ${email}`);
  }

  validatePassword(password: string): boolean {
    console.log('Validating password...');
    return true;
  }

  sendWelcomeEmail(email: string): void {
    console.log(`Sending email to ${email}`);
  }

  generateOtp(): string {
    console.log('Generating OTP...');

    const otp = '123456';

    return otp;
  }

  logRegistration(name: string): void {
    console.log('Logging registration...');
    console.log(`${name} registered successfully.`);
  }
}

const userService = new UserService();

userService.registerUser(
  'Saroj Panthi',
  'saroj@gmail.com',
  'password123',
);

/**
 *Violates Single Responsibility Principle (SRP)
 *
 * UserService is responsible for:
 *
 * 1. User registration
 * 2. Password validation
 * 3. OTP generation
 * 4. Database operations
 * 5. Sending emails
 * 6. Logging
 *
 * These are separate business responsibilities.
 *
 * If password rules change,
 * only validation should change.
 *
 * If the email provider changes,
 * only email logic should change.
 *
 * If the database changes,
 * only persistence logic should change.
 *
 * Since every responsibility is inside one class,
 * multiple unrelated changes require modifying UserService,
 * increasing coupling and the risk of introducing bugs.
 */