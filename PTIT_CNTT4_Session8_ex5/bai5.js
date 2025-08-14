function firstEven(arr) {
    return arr.find(function (item) { return item % 2 === 0; });
}
var numbers = [1, 3, 7, 8, 9];
var result = firstEven(numbers);
console.log(result);
