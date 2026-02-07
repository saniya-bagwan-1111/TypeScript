import { Shape } from "./Shape"

 export class Reactangle extends Shape{
    private _width:number

    constructor(X: number,y: number,width:number,private _heigth: number){
        super(X,y);
        this._width=width;
    }

    public get width(): number{
        return this._width;
    }
    public set width(value: number)
    {
        this._width=value;
    }

     public get heigth(): number {
        return this._heigth;
    }
    public set heigth(value: number) {
        this._heigth = value;
    }

    public getInfo(): String {
        return `Width=${this._width}, Height=${this._heigth}`;
        // return super.getInfo+`Width=${this._width}, Height=${this._heigth}`;
    }
    public calculateArea(): number {
        return this._width * this._heigth;
    }
 }