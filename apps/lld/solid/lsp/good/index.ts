import { AuthenticationService } from "./authentication-service";
import { EmailAuth } from "./email-auth";
import { GithubAuth } from "./github-auth";
import { GoogleAuth } from "./google-auth";
import { GuestAuth } from "./guest-auth";

const authService = new AuthenticationService();

authService.login(new GoogleAuth());
authService.login(new GithubAuth());
authService.login(new EmailAuth());
authService.login(new GuestAuth());