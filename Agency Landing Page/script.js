const hambuger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

const hLink = document.querySelectorAll("#menu a");


const faSolid = document.querySelector(".fa-solid");


hambuger.addEventListener("click",()=> {
    menu.classList.toggle("hidden");

    if(menu.classList.contains("hidden")){
        document.body.classList.remove("overflow-hidden");
    } else {
        document.body.classList.add("overflow-hidden");
    }

    faSolid.classList.toggle("fa-bars");
    faSolid.classList.toggle("fa-xmark");
});


hLink.forEach((link) => {
    link.addEventListener("click",()=> {
        menu.classList.toggle("hidden");

        document.body.classList.remove("overflow-hidden");

        faSolid.classList.toggle("fa-bars");
        faSolid.classList.toggle("fa-xmark");
    });
});

