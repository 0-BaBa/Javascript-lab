// DOM - document object model is a programming interface for web documents.
// It represents the page so that programs can change the document structure, style, and content.
// The DOM represents the document as nodes and objects; that way, programming languages can interact with the page.
// The DOM is not part of the JavaScript language, but it is a standard that allows JavaScript to interact with HTML and CSS.
// The DOM is a tree-like structure where each node represents an element in the document.
// it basically creates an API for the document that can be used to manipulate the document and its elements.

// element selectors -
// 1. getElementById() - returns the element that has the ID attribute with the specified value. element or null
// 2. getElementsByClassName() - returns a collection of all elements in the document with the specified class name.   html collection
// 3. getElementsByTagName() - returns a collection of all elements in the document with the specified tag name.   html collection
// 4. querySelector() - returns the first element that matches a specified CSS selector(s) in the document.   element or null 
// 5. querySelectorAll() - returns all elements that matches a specified CSS selector(s) in the document.  nodelist

// examples of each element selectors-
const elementById = document.getElementById("myId");
const elementsByClassName = document.getElementsByClassName("myClass");
const elementsByTagName = document.getElementsByTagName("div");
const firstElementBySelector = document.querySelector(".myClass");
const allElementsBySelector = document.querySelectorAll(".myClass");

for (const element of allElementsBySelector) {
    console.log(element);
}

// remember we cant use foreach methods directly in these since they are not actually arrays, instead we can typecast to array or use 0-based indexing
Array.from(fruits).forEach(fruit => {
    console.log(fruit);
    fruit.style.backgroundColor = "white";
});