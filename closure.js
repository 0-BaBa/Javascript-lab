// Closure = function defined inside another function, inner function has the access to all variables and scope of the outer function.
function outerFunction() {
    let outerVariable = "I am from outer function";
    function innerFunction() {
        console.log(outerVariable); // inner function has access to outer function's variable
    }
    innerFunction(); // calling inner function
}