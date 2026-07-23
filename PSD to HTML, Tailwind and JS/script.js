const header = document.querySelector("header");

window.onscroll = () => {
  /* window browser ka sabsey baara object hota ha */

  /*      
          Window
            └── Document
                  └── HTML
                      └── Body
                            └── Elements
                      
        
  */

  if (window.scrollY > 100) {
    /* onScroll yeah ik event ha, matlab jab bhi user page scroll karey yeah function chala do, jab user 100px say zaida scroll karey yeah function chala do */
    header.classList.add("bg-primary-dark");
  } else {
    header.classList.remove("bg-primary-dark");
  }
};

const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const hLink = document.querySelectorAll(".hLink");

const faSolid = document.querySelector(".fa-solid");

hamburger.addEventListener("click", () => {
  menu.classList.toggle(
    "hidden",
  ); /* agar phley class mojod ha to hidden remove kar deta ha jaisey idhar pheley class mojod ha hidden name say, phir baad me remove karta ha */
  faSolid.classList.toggle("fa-bars");
  faSolid.classList.toggle("fa-xmark");
});

hLink.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.toggle("hidden");
    faSolid.classList.toggle("fa-bars");
    faSolid.classList.toggle("fa-xmark");
  });
});

/* testmonial */

const userTexts = document.querySelectorAll(".user-text");
const userPics = document.querySelectorAll(".user-pic");

const activeText = document.querySelector(".active-text");
const activePic = document.querySelector(".active-pic");

function showReview() {
  for (userPic of userPics) {
    userPic.classList.remove("active-pic");
  }

  for (userText of userTexts) {
    userText.classList.remove("active-text");
  }

  let i = Array.from(userPics).indexOf(event.target);
  userPics[i].classList.add("active-pic");
  userTexts[i].classList.add("active-text");
}

const toggleBtn = document.getElementById("toggleBtn");

/* Front Cards */
const card1Front = document.getElementById("card_1_front");
const card2Front = document.getElementById("card_2_front");
const card3Front = document.getElementById("card_3_front");

/* Back Cards */
const card1Back = document.getElementById("card_1_back");
const card2Back = document.getElementById("card_2_back");
const card3Back = document.getElementById("card_3_back");

toggleBtn.addEventListener("change", () => {
  card1Front.classList.toggle("-rotate-y-180");
  card2Front.classList.toggle("-rotate-y-180");
  card3Front.classList.toggle("-rotate-y-180");

  card1Back.classList.toggle("rotate-y-180");
  card2Back.classList.toggle("rotate-y-180");
  card3Back.classList.toggle("rotate-y-180");
});


/* Form Javascript */


const form = document.getElementById("form");
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    try {

        const response = await fetch("https://api.web3forms.com/submit",{
                method: "POST",
                body: formData,
            }
        );

        const data = await response.json();

        if (data.success) {

            Toastify({
                text: "Message Sent Successfully!",
                duration: 3000,
                gravity: "top",
                position: "right",
            }).showToast();

            form.reset();

        } else {

            Toastify({
                text: data.message,
                duration: 3000,
                gravity: "top",
                position: "right",
            }).showToast();

        }

    } catch (err) {

        Toastify({
            text: "Something went wrong!",
            duration: 3000,
            gravity: "top",
            position: "right",
        }).showToast();

    }

    submitBtn.innerText = "Send Message";
    submitBtn.disabled = false;

});