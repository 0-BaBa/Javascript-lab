// Event listener is a inbuilt method that allows you to listen for events on a specific element.
// It takes two arguments: the event type and a callback function that will be executed when the event occurs.
// The event type is a string that specifies the type of event to listen for, such as "click", "mouseover", "keydown", etc.
// The callback function is a function that will be executed when the event occurs.

const myButton = document.getElementById("myButton");

// add event listener to the button
myButton.addEventListener("click", function () {
    alert("Button clicked!");
});

// or 
myButton.addEventListener("click", function (event) {
    event.target.alert("Button clicked!");
});

myButton.addEventListener("mouseover", function (event) {
    event.target.style.backgroundColor = "red";
});

// we also have keyboard events like keydown, keyup, keypress
myButton.addEventListener("keydown", function (event) {
    console.log("Key pressed:", event.key);
});

// we can also make moveable element using xy coordinates and mousemove event
const myElement = document.getElementById("myElement");
myElement.addEventListener("mousemove", function (event) {
    myElement.style.left = event.clientX + "px";
    myElement.style.top = event.clientY + "px";
});
