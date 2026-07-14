export class IndiaTax implements TaxStrategy{
    calculate(order: number): number {
        return order*0.15;
    }
}