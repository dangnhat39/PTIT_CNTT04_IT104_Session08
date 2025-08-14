function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const person = { name: "Vinh", age: 25 };
const job = { position: "Developer", salary: 2000 };

const merged = mergeObjects(person, job);

console.log(merged);
