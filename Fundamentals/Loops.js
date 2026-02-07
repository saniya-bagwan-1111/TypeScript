//for Loop
for (var i = 0; i < 5; i++) {
    console.log(i);
}
//Array
var arr = [1, 8, 4, 5, 7, 8, 2];
console.log('Integer Array elements');
for (var i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
console.log('String Array elements');
var strarr = ['A', 'B', 'D', 'M', 'E'];
console.log('Using for each like loop');
for (var _i = 0, strarr_1 = strarr; _i < strarr_1.length; _i++) {
    var a = strarr_1[_i];
    console.log(a);
}
//for loop
console.log('Using for loop');
for (var a = 0; a < strarr.length; a++) {
    if (strarr[a] == 'M') {
        console.log("Condition matched");
    }
    console.log(strarr[a]);
}
