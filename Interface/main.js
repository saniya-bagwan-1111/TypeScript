"use strict";
exports.__esModule = true;
var CricketCoach_1 = require("./CricketCoach");
var GolfCoach_1 = require("./GolfCoach");
var cricketCoach = new CricketCoach_1.CricketCoach();
console.log(cricketCoach.getDailtWorkout());
var golfCoach = new GolfCoach_1.GolfCoach();
console.log(golfCoach.getDailtWorkout());
/**
 * Output-
 * PS D:\React\Typescript\Interface> tsc main.ts
PS D:\React\Typescript\Interface> node main.js
Cricket Coach Class Daily workout method
Golf Coach Class Daily workout method
 */
console.log("--------------Second way of calling method----------");
var coach = [];
coach.push(cricketCoach);
coach.push(golfCoach);
for (var _i = 0, coach_1 = coach; _i < coach_1.length; _i++) {
    var c = coach_1[_i];
    console.log(c.getDailtWorkout());
}
