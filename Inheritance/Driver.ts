import { Shape } from "./Shape";
import {Circle} from './Circle';
import { Reactangle } from "./Reactangle";

let shape=new Shape(19,2);
console.log(shape.getInfo());

let circle=new Circle(1,2,3);
console.log(circle.getInfo());

let reactangle=new Reactangle(3,4,1,1);
console.log(reactangle.getInfo());

