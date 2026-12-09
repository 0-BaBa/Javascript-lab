/* element.classList is a DOMTokenList. It manages the class attribute one token at a time, so you never have to parse or concatenate class strings yourself.
 Method / property             Purpose                                     Returns
add(a, b, ...)        add one or more classes (ignores duplicates)       undefined
remove(a, b, ...)     remove classes (no error if absent)                undefined
toggle(a)             add if missing, remove if present                  true if now present
toggle(a, force)      force true = add, false = remove                   same as force
contains(a)           test for a class                                   boolean
replace(old, new)     swap one class for another                         boolean (did it replace?)
length, item(i), [i]  count and index access                             number / string
*/

const btn = document.querySelector("button");
btn.classList.add("primary", "large"); // several at once
btn.classList.remove("large");
btn.classList.toggle("active"); // flips it
btn.classList.toggle("dark", window.matchMedia("(prefers-color-scheme: dark)").matches);
btn.classList.contains("primary"); // -> true
btn.classList.replace("primary", "danger"); // -> true
// Spread an array of classes
const classes = ["a", "b", "c"];
btn.classList.add(...classes);
// Iterate (it is iterable)
for (const c of btn.classList) console.log(c);
console.log(btn.classList.value); // "danger a b c active"

// mainly used for styling, but can be used for other purposes too.
// For example, you could use a class to mark an element as "selected" or "hidden" and then use CSS to style it accordingly.

// Avoid el.className = "x" unless you want to replace all classes. It wipes the existing ones, and add with a string containing spaces (classList.add("a b")) throws an InvalidCharacterError.