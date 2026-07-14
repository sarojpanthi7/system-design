export class NepalTax implements TaxStrategy{
    calculate(order: number): number {
        return order*0.13;
    }
}