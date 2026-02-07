import { Shape } from "./Shape";
import {Circle} from './Circle';
import { Reactangle } from "./Reactangle";

// let shape=new Shape(19,2);//we can instantiate abstrat class
let circle=new Circle(1,2,3);
let reactangle=new Reactangle(3,4,1,1);

let shapes: Shape[] = [];
// shapes.push(shape);// will throw error
shapes.push(circle);
shapes.push(reactangle);

for (let s of shapes){
    console.log("Info: "+s.getInfo());
    console.log("Area"+s.calculateArea())
}