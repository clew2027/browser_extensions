document.addEventListener("DOMContentLoaded", () => {
     
const viewMode = document.getElementById("viewmode");
const body = document.querySelector("body");
var light = true;

let cardsection = document.querySelector(".card-section");


viewMode.addEventListener("click", () => {
    light = !light;
    if (light) {
        viewMode.src = "assets/images/icon-moon.svg";
        body.style.backgroundImage = "linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)";
    } else {
        viewMode.src = "assets/images/icon-sun.svg";
        body.style.backgroundImage = "linear-gradient(180deg, #040918 0%, #091540 100%)";
    }   
});

let extensions = [];

fetch("data.json")
    .then(response => response.json())
    .then (data => {
        extensions = data;
        renderCards(extensions);
        }
    ).catch(error => console.error("Error loading extnetions:", error));

function renderCards(array) {
    cardsection.innerHTML = "";
    array.forEach(extension => {
        const card = document.createElement("div");
        card.classList.add("card");

        const cardtop = document.createElement("div");
        cardtop.classList.add("card-top");

        const image = document.createElement("img");
        image.src = extension.logo;
        image.alt = extension.name + "logo";

        const textwrapper = document.createElement("div");
        textwrapper.classList.add("text-wrapper");

        const title = document.createElement("h2");
        title.textContent = extension.name;

        const desc = document.createElement("p");
        desc.textContent = extension.description;

        textwrapper.appendChild(title);
        textwrapper.appendChild(desc);

        cardtop.appendChild(image);
        cardtop.appendChild(textwrapper);

        const bottom = document.createElement("div");
        bottom.classList.add("bottom");

        const b = document.createElement("button");
        b.textContent = "Remove";

        b.addEventListener("click", () => card.remove());

        const toggleWrapper = document.createElement("div");
        toggleWrapper.classList.add("toggle-wrapper");

      
        const toggleOval = document.createElement("div");
        toggleOval.classList.add("toggle-oval");
        const toggleCircle = document.createElement("div");
        toggleCircle.classList.add("toggle-circle");

        toggleOval.appendChild(toggleCircle);

        bottom.appendChild(b);
        bottom.appendChild(toggleWrapper);


        toggleWrapper.appendChild(toggleOval);

        card.appendChild(cardtop);
        card.appendChild(bottom);
        cardsection.appendChild(card);

        toggleWrapper.addEventListener("click", () => {
            extension.isActive = !extension.isActive;
            toggleOval.style.backgroundColor = extension.isActive
                ? "hsl(3, 77%, 44%)"
                : "hsl(226, 11%, 37%)";

            
            toggleCircle.style.left = extension.isActive ? "27px" : "3px"; 
        });

        
            toggleOval.style.backgroundColor = extension.isActive
                ? "hsl(3, 77%, 44%)"
                : "hsl(226, 11%, 37%)";
            toggleCircle.style.left = extension.isActive ? "27px" : "3px";
    });
};


const allBtn = document.querySelector("button:nth-of-type(1)");
const activeBtn = document.querySelector("button:nth-of-type(2)");
const inactiveBtn = document.querySelector("button:nth-of-type(3)");

allBtn.addEventListener("click", () => renderCards(extensions));
activeBtn.addEventListener("click", () =>
  renderCards(extensions.filter(e => e.isActive))
);
inactiveBtn.addEventListener("click", () =>
  renderCards(extensions.filter(e => !e.isActive))
);
});



 