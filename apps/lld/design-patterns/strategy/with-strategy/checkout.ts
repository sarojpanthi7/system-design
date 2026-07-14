export class CheckoutService{
    constructor(
        private taxStrategy: TaxStrategy
    ) {}
    calculate(order: number){
        this.taxStrategy.calculate(order);
    }
}