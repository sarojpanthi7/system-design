import { PaymentService } from "./payment-service";
import { EsewaPayment } from "./esewa-payment";
import { KhaltiPayment } from "./khalti-payment";
import { ConnectIpsPayment } from "./connect-ips-payment";

const paymentService = new PaymentService();

paymentService.makePayment(new EsewaPayment(), 500);

paymentService.makePayment(new KhaltiPayment(), 1200);

paymentService.makePayment(new ConnectIpsPayment(), 3000);