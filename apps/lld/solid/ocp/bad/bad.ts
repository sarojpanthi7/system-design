export class PaymentService{

    payWithEsewa(amount: number){
        const esewaAccount = "98xxxxxxxx";
        console.log(`Paying amoutn ${amount} to account: ${esewaAccount}`);
    }

    payWithKhalti(amount: number){
        const khaltiAccount = "97xxxxxxxx";
        console.log(`Paying amount: ${amount} via khalti to: ${khaltiAccount}`);
    }

    payWithConnectIPS(amount: number){
        const connectIpsUsername = "abcduserxx";
        console.log(`Paying amount: ${amount} to user: ${connectIpsUsername} via Connect IPS`);
    }

    /**
     * We will keep adding new payment method here. While adding or modifying a particular payment method it may break other.
     * Therefore, better practice is to saperate them all.
     */

}