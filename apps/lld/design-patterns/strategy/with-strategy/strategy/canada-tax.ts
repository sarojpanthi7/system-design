export class CanadaTax implements TaxStrategy{
    calculate(order: number): number {
        return order*0.11;
    }
}