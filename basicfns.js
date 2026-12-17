//Default to const, use let when you must reassign, and avoid var.
// The famous loop bug
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); // -> 3 3 3 (one shared var)
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j)); // -> 0 1 2 (new j each time)

// this does not work on arrow functions, it will start looking in global scope not user
const person = {
    name: "Asha",
    greet() { return `Hi, I am ${this.name}`; },
    greetArrow: () => `Hi, I am ${this?.name}`, // arrow: no own this
};
person.greet(); // -> "Hi, I am Asha"
person.greetArrow(); // -> "Hi, I am undefined" (this is not person)

const lost = person.greet; // method detached from its object
lost(); // this is undefined/global -> wrong name


// call & apply & bind
function intro(city, country) { return `${this.name} from ${city}, ${country}`; }
intro.call({ name: "Ravi" }, "Ludhiana", "India"); // args listed
intro.apply({ name: "Ravi" }, ["Ludhiana", "India"]); // args as array
const bound = intro.bind({ name: "Ravi" }, "Ludhiana"); // returns a new function
bound("India");


//Equality, truthiness and nullish handling
0 == ""; // true (== coerces types)
null == undefined; // true
"5" == 5; // true
0 === ""; // false (=== compares type and value: use this)
NaN === NaN; // false -> use Number.isNaN(x)
Object.is(NaN, NaN);// true
// Falsy values: false, 0, -0, 0n, "", null, undefined, NaN. Everything else is truthy
// (including "0", "false", [] and {}).
const qty = 0;
qty || 10; // -> 10 (|| treats 0 as missing)
qty ?? 10; // -> 0 (?? only replaces null / undefined)
user?.address?.city; // undefined instead of a TypeError if a link is missing
user.getName?.(); // call only if the method exists
settings.theme ??= "light"; // assign only if null/undefined
//Use === and !== always. Use ?? for defaults when 0, false or "" are valid values.