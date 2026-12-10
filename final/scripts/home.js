 import {navigation} from "./navigation.mjs";

navigation();


const url = "data/vinyls.json";
const cards = document.querySelector("#catalog");
async function getVinylsData() {
   try{ const response = await fetch(url);
   
   if (response.ok){
    const data = await response.json();
     displayVinyls(data.vinyls);
   }
   else {
    throw Error(await response.text());
   }}
   catch (error) {   console.log(error);
        }
}

getVinylsData();


const displayVinyls = (vinyls) => {
         const randomVinyls = vinyls.filter(vinyl => vinyl.topSeller === true);
       const  randomVinylsSort =  randomVinyls.sort(() => Math.random() - 0.5).slice(0,3);
        randomVinylsSort.forEach((vinyl) => {
        const card = document.createElement("section");
        const title = document.createElement("h3");
        const img = document.createElement("img");
        const information = document.createElement("div");
        const artist = document.createElement("p");
        const year = document.createElement("p");
        const genre = document.createElement("p");
        const price = document.createElement("p");
        title.textContent = `${vinyl.title}`;
        artist.textContent = `Artist: ${vinyl.artist}`;
        year.textContent = `Year: ${vinyl.year}`;
        genre.textContent = `Genre: ${vinyl.genre}`;
        price.textContent = `Price: ${vinyl.price}`;
        img.setAttribute("src", vinyl.image);
        img.setAttribute("alt", `a photo of ${vinyl.title}`);
        img.setAttribute("loading", "lazy");
        img.setAttribute("width", "300");
        img.setAttribute("height", "300");
        card.appendChild(title);
        card.appendChild(img);
        card.appendChild(information);
        information.appendChild(artist);
        information.appendChild(year);
        information.appendChild(genre);
        information.appendChild(price);
        cards.appendChild(card);
    });

}

// Local Message 

const message = document.querySelector("#localMessage");
const msToDay = 86400000;
const now = Date.now();

const lastVisit = localStorage.getItem("azuaVinylsLastVisit"); 

if (lastVisit === null) {
    message.textContent = "Welcome! Let us know if you have any questions or need help finding a specific record."; 
}
else { 

    const daysElapsed = (now - Number(lastVisit)) / msToDay; 

    if (daysElapsed < 1) {
     message.textContent = "Welcome back! Glad to see you spinning with us again today."
    }
    else {
     const wholeDays = Math.floor(daysElapsed);

     if (wholeDays === 1) {
        message.textContent = `You last visited 1 day ago.`
     } else {
        message.textContent = `Welcome back! Your last visit was ${wholeDays} days ago.`
     }

    }
}
localStorage.setItem("azuaVinylsLastVisit", now);

