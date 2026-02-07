"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reactangle = void 0;
var Shape_1 = require("./Shape");
var Reactangle = /** @class */ (function (_super) {
    __extends(Reactangle, _super);
    function Reactangle(X, y, width, _heigth) {
        var _this = _super.call(this, X, y) || this;
        _this._heigth = _heigth;
        _this._width = width;
        return _this;
    }
    Object.defineProperty(Reactangle.prototype, "width", {
        get: function () {
            return this._width;
        },
        set: function (value) {
            this._width = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Reactangle.prototype, "heigth", {
        get: function () {
            return this._heigth;
        },
        set: function (value) {
            this._heigth = value;
        },
        enumerable: false,
        configurable: true
    });
    Reactangle.prototype.getInfo = function () {
        return "Width=".concat(this._width, ", Height=").concat(this._heigth);
        // return super.getInfo+`Width=${this._width}, Height=${this._heigth}`;
    };
    Reactangle.prototype.calculateArea = function () {
        return this._width * this._heigth;
    };
    return Reactangle;
}(Shape_1.Shape));
exports.Reactangle = Reactangle;
