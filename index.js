// element selectors = Methods used to target and manipulate HTML elements 
//                                     They allow you to select one or multiple HTML elements
//                                     from the DOM (Document Object Model)

// 1. document.getElementById()                 // ELEMENT OR NULL
// 2. document.getElementsClassName()  // HTML COLLECTION
// 3. document.getElementsByTagName() // HTML COLLECTION
// 4. document.querySelector()                    // FIRST ELEMENT OR NULL
// 5. document.querySelectorAll()               // NODELIST

const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = "red";
myHeading.style.textAlign = "center";

console.log(myHeading);

const fruits = document.getElementsByClassName("fruits");

for(let fruit of fruits){
fruit.style.backgroundColor = "yellow";
}
Array.from(fruits).forEach(fruit => {
    fruit.style.backgroundColor = "yellow";
})

console.log(fruits);

const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li");

for(let h4element of h4Elements){
h4element.style.backgroundColor = "green";
}

for(let liElement of liElements){
liElement.style.backgroundColor = "blue";
}

console.log(h4Elements);

const element = document.querySelector(".fruits");
element.style.backgroundColor = "black";