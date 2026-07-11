import { PaymentMethod } from "./payment-method";

export class PaymentService{
    makePayment(
        PaymentMethod: PaymentMethod,
        amount:number,
    ): void {
        PaymentMethod.pay(amount);
    }
}