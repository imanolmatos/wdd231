 import {navigation} from "./navigation.mjs";

navigation();

//Json 

const url = "data/vinyls.json";
const cards = document.querySelector("#catalog");
//Async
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
    vinyls.forEach((vinyl) => {
        const card = document.createElement("section");
        const title = document.createElement("h3");
        const img = document.createElement("img");
        const information = document.createElement("div");
        const artist = document.createElement("p");
        const year = document.createElement("p");
        const genre = document.createElement("p");
        const price = document.createElement("p");
        const button = document.createElement("button");
        button.textContent = "See details";
        button.setAttribute("type","button");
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
        card.appendChild(button);
        button.addEventListener("click",() => {showVinylDetails(vinyl)}
        )
        information.appendChild(artist);
        information.appendChild(year);
        information.appendChild(genre);
        information.appendChild(price);
        cards.appendChild(card);
    });

}

//  Filter Button 

const gridButton = document.querySelector("#grid");
const listButton = document.querySelector("#list");
const catalog = document.querySelector("#catalog");


gridButton.addEventListener("click", () => {
    catalog.classList.remove("filterList");
    gridButton.classList.add("buttonActivated");
    listButton.classList.remove("buttonActivated");

});



listButton.addEventListener("click", () => {
    catalog.classList.add("filterList");
    gridButton.classList.remove("buttonActivated");
    listButton.classList.add("buttonActivated");

});

// Modal

const modal = document.querySelector("#vinyl-modal");



const showVinylDetails = (vinyl) => {
   modal.innerHTML= `
          <div class="modal-header">   
          <h3>${vinyl.title}</h3>
          <button class="close-modal-button" aria-label="Close Modal"> ❌</button>
          </div>
          <ul>
                    <li>
                       Artist: ${vinyl.artist}
                    </li>
                    <li>
                       Year: ${vinyl.year}
                    </li>
                    <li>
                        Genre: ${vinyl.genre}
                    </li>
                                <li>
                        Price: ${vinyl.price}
                    </li>
                     <li>
                        Format: ${vinyl.format}
                    </li>
                     <li>
                        Description: ${vinyl.description}
                    </li>
                     <li>
                        Songs included: ${vinyl.tracks.join(", ")}
                    </li>
                    <li>
                        How does this album sound? 
                         <button class="play-music" aria-label="Play button"> Play track </button>
                         <div class="listen-song"> </div>
                    </li>                
                </ul>
   `
const closeButton = document.querySelector(".close-modal-button"); 
const listenSong = document.querySelector(".play-music"); 



closeButton.addEventListener("click",()=> {
     const stopSong = modal.querySelector("audio");
    if (stopSong){
        stopSong.pause();
    }
    modal.close()});
 

// API
listenSong.addEventListener("click",async ()=>{
    const urlApi = `https://itunes.apple.com/search?term=${encodeURIComponent(vinyl.searchQuery)}&entity=song&limit=1`;
    try {
        const response = await fetch(urlApi);
        if (response.ok) {
           const data = await response.json();
           console.log(data)
          const play = document.querySelector(".listen-song")
          if (data.results.length > 0 && data.results[0].previewUrl) {
          play.innerHTML=`  <audio src="${data.results[0].previewUrl}" controls autoplay> </audio>`}
          else {
            play.innerHTML = "Preview not available";
          };
       

        } else {
            throw Error(await response.text());
        } 
        }catch (error) {
            console.log(error);
        }
    



})

    modal.showModal();
};

