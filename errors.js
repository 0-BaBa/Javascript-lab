// synchronous and asynchronous code
// synchronous code -  the code is executed line by line , one after another
console.log("Synchronous code starts");
console.log("This is synchronous code");
console.log("Synchronous code ends");
// asynchronous code -  the code is executed in a non-blocking way , it can be executed after a certain time or after an event occurs
// used in web development to handle tasks that take time to complete like fetching data from an API, reading files, etc


// error handling in js -  the process of handling errors that occur during the execution of a program
// try -  the block of code that we want to test for errors
// catch -  the block of code that will be executed if an error occurs in the try block
// finally -  the block of code that will be executed regardless of whether an error occurs or not
try {
    console.log("This is a try block");
    console.lag("This will cause an error"); // this will cause an error because console.lag is not a function
    throw new Error("This is a custom error"); // this will throw a custom error
}
catch (error) {
    console.log("This is a catch block");
    console.log("Error message: " + error.message);
    // used for logging errors, displaying error messages to users, etc
}
finally {
    console.log("This is a finally block");
    // use for close connections, clean up code, etc
}
console.log("This is the end of the program");
// if we hadnt written error blocks this line would have not been executed because the program would have stopped executing after the error occurred