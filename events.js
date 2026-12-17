// An event listener runs a function when something happens on an element: a click, a key press, a form submission, a page load and so on. 
// addEventListener is the standard way to attach one.

const btn = document.querySelector("#save");
function handleClick(event) {
    console.log("clicked", event.type); // -> clicked click
}
btn.addEventListener("click", handleClick); // attach
btn.addEventListener("click", () => console.log("second listener")); // many allowed
btn.removeEventListener("click", handleClick); // detach (needs the SAME reference
//Prefer addEventListener over btn.onclick = ... or the HTML onclick="" attribute. onclick allows only one handler and a new assignment silently replaces the old one.

/* The event object
    Property                      method 
e.target              the element that was actually clicked (the deepest one)
e.current             Target the element the listener is attached to
e.type               "click", "keydown", ...
e.preventDefault()   cancel the browser's default action (link navigation, form submit)
e.stopPropagation()  stop the event bubbling up to ancestors
e.key, e.code, e.ctrlKey, e.shiftKey    keyboard details (e.key is the character, e.code the physical key)
e.clientX, e.clientY   mouse position relative to the viewport
*/

//Listener options
btn.addEventListener("click", onClick, { once: true }); // auto-removes after first run
// passive: promise not to call preventDefault (smoother scrolling)
window.addEventListener("scroll", onScroll, { passive: true });
parent.addEventListener("click", onClick, { capture: true }); // run in capture phase
// Remove many listeners at once with an AbortController
const ctrl = new AbortController();
btn.addEventListener("click", onClick, { signal: ctrl.signal });
window.addEventListener("resize", onResize, { signal: ctrl.signal });
ctrl.abort(); // removes both


//Instead of attaching a listener to every list item, attach one to the parent and check e.target. It uses less memory and also works for items added later.
const list = document.querySelector("#todo-list");
list.addEventListener("click", e => {
    const li = e.target.closest("li"); // handles clicks on children of <li> too
    if (!li || !list.contains(li)) return; // click was outside any item
    if (e.target.matches(".delete")) li.remove();
    else li.classList.toggle("done");
});
// Items added later work automatically
list.insertAdjacentHTML("beforeend", "<li>New task <button class='delete'>x</button></li>");

//Listener options
btn.addEventListener("click", onClick, { once: true }); // auto-removes after first run
// passive: promise not to call preventDefault (smoother scrolling)
window.addEventListener("scroll", onScroll, { passive: true });
parent.addEventListener("click", onClick, { capture: true }); // run in capture phase
// Remove many listeners at once with an AbortController
const ct_rl = new AbortController();
btn.addEventListener("click", onClick, { signal: ctrl.signal });
window.addEventListener("resize", onResize, { signal: ctrl.signal });
ctrl.abort(); // removes both

//Forms and keyboard
const form = document.querySelector("#signup");
form.addEventListener("submit", e => {
    e.preventDefault(); // stop page reload
    const data = Object.fromEntries(new FormData(form)); // { email: "...", age: "..." }
    console.log(data);
});
input.addEventListener("input", e => console.log(e.target.value)); // live typing
document.addEventListener("keydown", e => {
    if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchBox.focus();
    }
    if (e.key === "Escape") closeModal();
});

//Page ready and custom events
document.addEventListener("DOMContentLoaded", () => {
    // DOM is parsed; images may still be loading. Not needed if your script has defer
});
// Custom events: build your own signals between components
const ev = new CustomEvent("cart:add", { detail: { id: 7, qty: 2 }, bubbles: true });
document.addEventListener("cart:add", e => console.log(e.detail.qty)); // -> 2
button.dispatchEvent(ev);


// this inside a handler: with a regular function, this is the element (e.currentTarget). With an arrow function it is inherited from the surrounding scope. Use e.currentTarget to be unambiguous.
// btn.addEventListener("click", doWork()) runs doWork immediately and registers its *return value*. Pass the function itself: doWork, or () => doWork(arg).