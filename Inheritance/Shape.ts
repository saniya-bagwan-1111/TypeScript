export class Shape{
    // private _x: number;
    // private _y: number;

    
    // constructor( _x: number, _y: number)
    // {
    //     this._x=_x;
    //     this._y=_y;
    // }
    //construuctor with declaration of variables, we can define as above also

    constructor(private  _x: number,private _y: number)
    {    }
    //accesstor
    public get x(): number
    {
        return this._x;
    }

    public set x(value: number){
        this._x=value;
 
    }
    public get y(): number{
        return this._y;
    }

    public set y(value: number){
        this._y=value;
    }

    getInfo(): String{
        return `x=${this._x}, y=${this._y}`;
    }
}