export class userRepository{
    save(name: string, email:string, password:string){
        //hash the password
        console.log(`Saving ${name} (${email}) to the database`);
        //save to database logic
    }
}