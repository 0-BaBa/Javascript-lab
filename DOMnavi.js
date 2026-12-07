// Navigating through the DOM tree using JavaScript
// some navigation properties of the DOM tree are -
// 1. parentNode - returns the parent node of the specified node in the DOM tree.
// 2. childNodes - returns a collection of a node's child nodes as a NodeList object.
// 3. firstChild - returns the first child node of the specified node in the DOM tree. 
// 4. lastChild - returns the last child node of the specified node in the DOM tree.
// 5. nextSibling - returns the next node at the same node tree level.
// 6. previousSibling - returns the previous node at the same node tree level.

// examples of each navigation properties-
const parentNode = document.getElementById("myId").parentNode;
const childNodes = document.getElementById("myId").childNodes;
const firstChild = document.getElementById("myId").firstChild;
const lastChild = document.getElementById("myId").lastChild;
const nextSibling = document.getElementById("myId").nextSibling;
const previousSibling = document.getElementById("myId").previousSibling;