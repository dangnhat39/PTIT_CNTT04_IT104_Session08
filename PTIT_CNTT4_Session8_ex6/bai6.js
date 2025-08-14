function findElement(arr, value) {
    return arr.find(function (item) { return item === value; });
}
console.log(findElement([1, 2, 3, 4], 3));
console.log(findElement(["apple", "banana", "cherry"], "banana"));
console.log(findElement([true, false, true], false));
