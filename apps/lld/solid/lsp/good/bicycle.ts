import { Bike } from "./bike";

let speed: number;

export class BiCycle implements Bike{
    turnEngineOn(): void {
        throw new Error("Cannot turn Engine on of Bicycle");
    }
    increaseSpeed(): void {
        speed = speed + 10;
    }
}