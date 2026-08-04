/* ===========================
   HM DIGITAL ARTS
   script.js
=========================== */

// Loader
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1000);
});

// Dark Mode
const darkBtn = document.getElementById("darkMode");

if (darkBtn) {
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("light");
    });
}

// WhatsApp Order
function order(product, price) {

    const phone = "923001234567";

    const message =
`Assalam O Alaikum

I want to order:

🎨 ${product}

💰 Price: Rs.${price}

Please send me more details.`;

    const url =
`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}

// Search Gallery
const search = document.getElementById("search");

if (search) {

search.addEventListener("keyup", () => {

const value = search.value.toLowerCase();

document.querySelectorAll(".card").forEach(card=>{

const title =
card.querySelector("h3").innerText.toLowerCase();

if(title.includes(value))
card.style.display="block";

else
card.style.display="none";

});

});

}

// Category Filter
const filters =
document.querySelectorAll(".category button");

filters.forEach(button=>{

button.addEventListener("click",()=>{

filters.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const category=
button.innerText.toLowerCase();

document.querySelectorAll(".card").forEach(card=>{

const title=
card.querySelector("h3").innerText.toLowerCase();

if(category=="all"){

card.style.display="block";

}

else if(title.includes(category)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

});