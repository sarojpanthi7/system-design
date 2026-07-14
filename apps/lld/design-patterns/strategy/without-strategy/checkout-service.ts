import { NepalTax } from "./nepal-tax";

export class CheckoutService{
    constructor(
        private nepalTax: NepalTax
    ) {}

    calculate() {
        let order = 50000;
        this.nepalTax.calculate(order);
    }
}