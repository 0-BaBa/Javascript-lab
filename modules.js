// ES6 modules -  an external file that can be imported into other js files , it contains reuseable code .like variables, class, object... etc
// In html when we write <script src="index.js"></script> we now have to write <script type="module" src = "">...

export const name = "John";
export const age = 30;

// then we create another file called main.js and import the variables from modules.js,like import {name, age} from './modules.js'