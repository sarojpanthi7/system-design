import { PaymentMethod } from "./payment-method";

export class ConnectIpsPayment implements PaymentMethod{
    pay(amount: number): void{
        const connectIpsUsername = "abcduserxx";
        console.log(`Paying amount: ${amount} to user: ${connectIpsUsername} via Connect IPS`);
    }
}