export class AuthenticationProvider {

    loginWithGoogle():void {
        console.log(`Trying to login with google auth`);
    }

    loginWithGithub():void {
        console.log(`Logging with Github..`);
    }

    loginWithEmail(email: string, password:string): void{
        console.log(`Trying to login to email: ${email}`);

        //validate password from db

        //if success allow login with an email
    }
}