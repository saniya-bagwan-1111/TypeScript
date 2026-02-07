"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Shape_1 = require("./Shape");
var Circle_1 = require("./Circle");
var Reactangle_1 = require("./Reactangle");
var shape = new Shape_1.Shape(19, 2);
var circle = new Circle_1.Circle(1, 2, 3);
var reactangle = new Reactangle_1.Reactangle(3, 4, 1, 1);
var shapes = [];
shapes.push(shape);
shapes.push(circle);
shapes.push(reactangle);
for (var _i = 0, shapes_1 = shapes; _i < shapes_1.length; _i++) {
    var s = shapes_1[_i];
    console.log(s.getInfo());
}
