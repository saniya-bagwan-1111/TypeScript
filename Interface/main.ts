
import { Coach } from "./Coach";
import { CricketCoach } from "./CricketCoach";
import { GolfCoach } from "./GolfCoach";

let cricketCoach=new CricketCoach();
console.log(cricketCoach.getDailtWorkout());

let golfCoach=new GolfCoach()
console.log(golfCoach.getDailtWorkout())
/**
 * Output-
 * PS D:\React\Typescript\Interface> tsc main.ts
PS D:\React\Typescript\Interface> node main.js
Cricket Coach Class Daily workout method
Golf Coach Class Daily workout method
 */

console.log("--------------Second way of calling method----------");
let coach : Coach[]=[];
coach.push(cricketCoach);
coach.push(golfCoach);
for(let c of coach){
    console.log(c.getDailtWorkout());
}