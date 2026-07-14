export class UsTax implements TaxStrategy{
    calculate(order: number): number {
        return order*0.40;
    }
}