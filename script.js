// Select elements using DOM methods
const title = document.getElementById("title");
const text = document.querySelector("#text");
const box = document.getElementById("box");

const changeTextBtn = document.getElementById("changeTextBtn");
const changeColorBtn = document.getElementById("changeColorBtn");
const toggleBtn = document.getElementById("toggleBtn");

// Change text content on button click
changeTextBtn.addEventListener("click", function () {
    text.textContent = "The text has been changed using JavaScript!";
    console.log("Text changed");
});

// Change text color dynamically
changeColorBtn.addEventListener("click", function () {
    title.style.color = "blue";
    console.log("Color changed");
});

// Toggle class on box
toggleBtn.addEventListener("click", function () {
    box.classList.toggle("active");
    console.log("Class toggled");
});
