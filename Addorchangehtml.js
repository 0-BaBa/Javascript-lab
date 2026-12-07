// EXAMPLE <h1>
// Create element
const newHeading = document.createElement("h1");
// Create text node
const headingText = document.createTextNode("Hello World!");


// add attribute or property
newHeading.appendChild(headingText);
newHeading.style.color = "white";


// append element to DOM
document.body.appendChild(newHeading);
// or 
document.getElementById("someid").append(newHeading);

// deleting it
document.body.removeChild(newHeading);