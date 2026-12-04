 import {places} from "../data/places.mjs";

//DATES
let current = document.querySelector("#currentyear");
let lastM = document.querySelector("#last");

let today = new Date();
let lastModif = new Date(document.lastModified);
let formatedLast = lastModif.toLocaleString("en-US", { timeZoneName: "short" });

current.innerHTML = today.getFullYear();
lastM.innerHTML = formatedLast;

// Hamburguer 

const hamButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");



hamButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    hamButton.classList.toggle("open");
});


//navegation updated

const navegationUpdated = document.querySelectorAll(".nav-link");
navegationUpdated.forEach(link =>
    link.addEventListener("click", () => {
        navegationUpdated.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    })
);

//Create cards


const cards = document.querySelector("#discover");

const displayPlaces = (places) => {
    places.forEach((place) => {
        const card = document.createElement("section");
        const name = document.createElement("h2");
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        const information = document.createElement("div");
        const address = document.createElement("address");
        const description = document.createElement("p");
        const button = document.createElement("button");
        button.textContent = "Learn More";
        button.setAttribute("type","button");
        name.textContent = `${place.name}`;
        address.textContent = `Address: ${place.address}`;
        description.textContent = `${place.description}`;
        img.setAttribute("src", place.photo);
        img.setAttribute("alt", `${place.name}`);
        img.setAttribute("loading", "lazy");
        img.setAttribute("width", "300");
        img.setAttribute("height", "200");
        card.appendChild(name);
        figure.appendChild(img);
        card.appendChild(figure);
        card.appendChild(information);
        card.appendChild(button);
        information.appendChild(address);
        information.appendChild(description);
        cards.appendChild(card);
    });
}

displayPlaces(places);

// Local Message 

const message = document.querySelector("#localMessage");
const msToDay = 86400000;
const now = Date.now();

const lastVisit = localStorage.getItem("lastVisit"); 

if (lastVisit === null) {
    message.textContent = "Welcome! Let us know if you have any questions."; 
}
else { 

    const daysElapsed = (now - Number(lastVisit)) / msToDay; 

    if (daysElapsed < 1) {
     message.textContent = "Back so soon! Awesome!"
    }
    else {
     const wholeDays = Math.floor(daysElapsed);

     if (wholeDays === 1) {
        message.textContent = `You last visited 1 day ago.`
     } else {
        message.textContent = `You last visited ${wholeDays} days ago.`
     }

    }
}
localStorage.setItem("lastVisit", now);

