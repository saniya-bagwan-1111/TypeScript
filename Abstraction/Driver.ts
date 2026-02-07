import { Shape } from "./Shape";
import {Circle} from './Circle';
import { Reactangle } from "./Reactangle";

//we cannot create object of abstract class
// let shape=new Shape(19,2);
// console.log(shape.getInfo());

let circle=new Circle(1,2,3);
console.log(circle.getInfo());
console.log('Area of circle'+circle.calculateArea())

let reactangle=new Reactangle(3,4,1,1);
console.log(reactangle.getInfo());
console.log('Area of Reactangle'+reactangle.calculateArea())

