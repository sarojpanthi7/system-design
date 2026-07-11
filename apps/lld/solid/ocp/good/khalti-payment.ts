import { PaymentMethod } from "./payment-method";

export class KhaltiPayment implements PaymentMethod{
    pay(amount: number){
        const khaltiAccount = "97xxxxxxxx";
        console.log(`Paying amount: ${amount} via khalti to: ${khaltiAccount}`);
    }
}