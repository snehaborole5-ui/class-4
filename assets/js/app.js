class Thermostat {
    constructor(targetTemp) {
        this.targetTemp = targetTemp;
    }

    controlAC(currentTemp) {
        if (currentTemp > this.targetTemp) {
            console.log("AC Status: Turning ON Cooling...");
        } else {
            console.log("AC Status: Turning OFF, Eco mode activated.");
        }
    }
}

const homeAC = new Thermostat(24);
homeAC.controlAC(30);
homeAC.controlAC(22);