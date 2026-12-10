// Attributes, dataset, styles
const link = document.querySelector("a");
link.getAttribute("href"); // exact value written in HTML
link.href; // property: resolved absolute URL
link.setAttribute("target", "_blank");
link.hasAttribute("download");
link.removeAttribute("target");
link.toggleAttribute("hidden"); // boolean attributes

//data-* attributes with dataset
// <li data-id="42" data-user-name="Asha">
const li = document.querySelector("li");
li.dataset.id; // "42" (always a string)
li.dataset.userName; // "Asha" (data-user-name becomes camelCase)
li.dataset.role = "admin"; // adds data-role="admin"
delete li.dataset.role; // removes it
Number(li.dataset.id) + 1; // convert before maths


//inline styles vs computed styles
box.style.backgroundColor = "tomato"; // camelCase, not background-color
box.style.setProperty("--accent", "#f0b429"); // CSS variables
box.style.cssText = "width:100px; height:50px"; // overwrites all inline styles
box.style.width; // "" if only set in a stylesheet
getComputedStyle(box).width; // the real final value, e.g. "300px"
// Size and position
const r = box.getBoundingClientRect(); // { top, left, width, height, ... } vs viewport
box.offsetWidth; // layout width incl. padding and border


// el.style only shows inline styles. To read what is actually applied use getComputedStyle(). To change many styles, toggle a class instead.