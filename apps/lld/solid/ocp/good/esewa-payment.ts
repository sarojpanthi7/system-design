import { PaymentMethod } from "./payment-method";

export class EsewaPayment implements PaymentMethod {
  pay(amount: number): void {
    const esewaNumber = "98xxxxxxxx";

    console.log(`Paying amoutn ${amount} to account: ${esewaNumber}`);
  }
}