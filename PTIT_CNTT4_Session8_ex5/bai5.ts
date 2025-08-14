function firstEven<T extends number>(arr: T[]): T | undefined {
    return arr.find(item => item % 2 === 0);
}

const numbers = [1, 3, 7, 8, 9];
const result = firstEven(numbers);
console.log(result); 
