// A NodeList is array-like: it has length, index access and forEach, but not map, filter or reduce. Convert it to real array when you need those.
const items = document.querySelectorAll("li");
items.forEach((li, i) => console.log(i, li.textContent)); // built-in forEach
for (const li of items) li.classList.add("seen"); // for...of works (iterable)
const arr1 = Array.from(items); // real array
const arr2 = [...items]; // spread does the same

items.length; // count
items[0]; // first element (undefined if empty)
items.item(0); // same, returns null if out of range

// NodeList is live in some cases, static in others. getElementsByTagName() returns a live NodeList, querySelectorAll() returns a static one.
const live = document.getElementsByClassName("x"); // HTMLCollection (live)
const staticL = document.querySelectorAll(".x"); // NodeList (static)
// lets take example by appending a element to live list 
const li = document.createElement("li");
li.className = "x";
document.getElementById("list").append(li);

console.log(live.length); // -> 3 (updated automatically)
console.log(staticL.length); // -> 2 (still the old snapshot)


// Looping over a live collection while removing items from it skips elements, because the collection shrinks as you go. Convert with Array.from() first, or use querySelectorAll.