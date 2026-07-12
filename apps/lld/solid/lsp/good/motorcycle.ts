import { Bike } from "./bike";

let isEngineOn: boolean = false;
let speed: number;

export class MotorCycle implements Bike{

    turnEngineOn(): void {
        isEngineOn: true;
        console.log(`Turning engine on`);
    }
    increaseSpeed(): void {
        speed = speed + 10;
    }
}