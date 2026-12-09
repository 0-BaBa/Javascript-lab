const card = document.createElement("div");
card.className = "card";
card.textContent = "Hello"; // safe: treated as plain text

const list = document.querySelector("#list");
list.append(card, "some text"); // add to end (accepts nodes AND strings)
list.prepend(card); // add to start
card.before(document.createElement("hr")); // insert as previous sibling
card.after(document.createElement("hr")); // insert as next sibling
card.replaceWith(document.createElement("section"));
card.remove(); // remove itself (no need for parent.removeChild)

const copy = card.cloneNode(true); // true = deep clone including children


//Property Behaviour Use when
//textContent    raw text of the node and descendants; fast; not affected by CSS setting or reading plain text
//innerText      text as rendered; respects display:none; triggers layout reading what the user sees
//innerHTML      parses a string as HTML trusted, static markup only

//  Never put user input into innerHTML. It allows XSS (script injection). Use textContent, or build elements with createElement.
const name = "<img src=x onerror=alert(1)>";
box.innerHTML = name; // DANGEROUS: runs the attacker's code
box.textContent = name; // SAFE: shown literally as text
// we should not put anything in innerHTML that comes from the user, because it can be used to inject malicious code.
// Instead, we should use textContent or create elements with createElement and set their properties directly.


//Rendering many items efficiently
const users = ["Asha", "Ravi", "Meena"];
// insertAdjacentHTML: fast for trusted markup. Positions:
// "beforebegin" | "afterbegin" | "beforeend" | "afterend"
list.insertAdjacentHTML("beforeend", "<li>New item</li>");
// DocumentFragment: build off-screen, touch the live DOM once. Use when creating many elements.
const frag = document.createDocumentFragment();
users.forEach(u => {
    const li = document.createElement("li");
    li.textContent = u;
    frag.append(li);
});
list.append(frag); // one reflow instead of three
// Even shorter with map + replaceChildren
list.replaceChildren(
    ...users.map(u => Object.assign(document.createElement("li"), { textContent: u }))
);