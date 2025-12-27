// MOBILE MENU
function toggleMenu(){
    document.getElementById("menu").classList.toggle("show");
}

// CITY + BACKGROUND CHANGE
const places = [
    { name: "Karachi", image: "mazar-e-quaide.jpg" },
    { name: "Islamabad", image: "faisal-mosque-6191914.jpg" },
    { name: "Hunza", image: "hunza.jpg" },
    { name: "Peshawar", image: "khyber-pass.jpg" },
    { name: "Quetta", image: "hanna-lake.jpg" },
    { name: "Multan", image: "multan-shrine.jpg" }
];

let index = 0;
const cityText = document.getElementById("city");
const header = document.getElementById("header");

setInterval(() => {
    index = (index + 1) % places.length;

    cityText.textContent = places[index].name;
    header.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.3)), url(${places[index].image})`;

}, 2000);
