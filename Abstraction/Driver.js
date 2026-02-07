"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Circle_1 = require("./Circle");
var Reactangle_1 = require("./Reactangle");
//we cannot create object of abstract class
// let shape=new Shape(19,2);
// console.log(shape.getInfo());
var circle = new Circle_1.Circle(1, 2, 3);
console.log(circle.getInfo());
console.log('Area of circle' + circle.calculateArea());
var reactangle = new Reactangle_1.Reactangle(3, 4, 1, 1);
console.log(reactangle.getInfo());
console.log('Area of Reactangle' + reactangle.calculateArea());
