//for Loop
for(let i=0;i<5;i++)
{
    console.log(i)
}

//Array
let arr: number[]=[1,8,4,5,7,8,2];
console.log('Integer Array elements')
for(let i=0;i<arr.length;i++)
{
    console.log(arr[i])
}


console.log('String Array elements')
let strarr: string[]=['A','B','D','M','E'];
console.log('Using for each like loop')
for (let a of strarr)
{
    console.log(a);
}

//for loop
console.log('Using for loop')
for (let a=0;a<strarr.length;a++)
{
    if(strarr[a]=='M')
    {
        console.log("Condition matched")
    }
    console.log(strarr[a]);
}