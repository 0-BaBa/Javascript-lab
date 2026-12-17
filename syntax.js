// Create the user object
const user = {
    name: "Aarav",
    age: 24, // Optional: if omitted, 'age' defaults to 18 during destructuring
    address: {
        city: "Chandigarh",
        state: "Punjab" // Extra properties are allowed and simply ignored
    }
};
// Destructuring
const { name, age = 18, address: { city } = {} } = user;
//Because you included default values (= 18 and = {}), your destructuring syntax safely handles incomplete user objects without throwing a TypeError:
//• Missing age: If user has no age key, age automatically falls back to 18.
//• Missing address: Because of = {}, if user has no address object at all, JavaScript safely evaluates city as undefined instead of crashing.



const [first, , third, ...others] = [1, 2, 3, 4, 5]; // skip, rest
[a, b] = [b, a]; // swap without a temp
// 1. Default space-separated values (others stays an array)
console.log(first, third, others);
// Output: 1 3 [ 4, 5 ]

// 2. Comma-separated values (spreading `others` unpacks the array)
console.log(first, third, ...others);
// Output: 1 3 4 5

// 3. Exact "1,3,45" string (joining the rest array without a separator)
console.log(`${first},${third},${others.join("")}`);
// Output: 1,3,45

// 4. Exact "1,3,4,5" string (combining all into one array and joining with commas)
console.log([first, third, ...others].join(","));
// Output: 1,3,4,5



function createUser({ name, role = "guest" } = {}) { // destructure parameters
    return { name, role }; // property shorthand
}
// 1. Pass both name and role
const admin = createUser({ name: "Aarav", role: "admin" });
console.log(admin); // { name: "Aarav", role: "admin" }

// 2. Pass only name (role falls back to "guest")
const visitor = createUser({ name: "Priya" });
console.log(visitor); // { name: "Priya", role: "guest" }

// 3. Pass nothing (the `= {}` prevents a crash; name is undefined, role is "guest")
const anonymous = createUser();
console.log(anonymous); // { name: undefined, role: "guest" }



// Spread and rest
const merged = { ...defaults, ...overrides }; // shallow merge (later wins)
const copy = [...arr, 4]; // copy and append
Math.max(...[3, 9, 2]); // -> 9
function sum(...nums) { return nums.reduce((a, b) => a + b, 0); } // rest parameters


// Template literals
const n = items.length;
const msg = `Hello ${user.name}, you have ${n} item${n === 1 ? "" : "s"}`;
const html = `
 <li class="${done ? "done" : ""}">${esc(title)}</li>
`;


// Computed keys and short methods
const key = "score";
const obj = { [key]: 10, [`${key}Max`]: 100, log() { console.log(this[key]); } };

//NOTE Spread and Object.assign make shallow copies. Nested objects are still shared. For a deep copy use
structuredClone(obj)