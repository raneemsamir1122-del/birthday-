// ===============================
// Birthday Surprise Script
// ===============================


// Open message page from the seal

const seal = document.querySelector(".seal");

if (seal) {

    seal.addEventListener("click", function () {

        // seal animation
        seal.style.transform = "translateX(-50%) scale(1.2)";

        // go to message page
        setTimeout(() => {

            window.location.href = "message.html";

        }, 500);

    });

}



// ===============================
// Floating hearts animation
// ===============================

const hearts = document.querySelectorAll(".floating-hearts span");

hearts.forEach((heart, index) => {

    heart.style.animationDelay = `${index * 0.5}s`;

});



// ===============================
// Floating balloons animation
// ===============================

const balloons = document.querySelectorAll(".floating-balloons .balloon");

balloons.forEach((balloon, index) => {

    balloon.style.animationDelay = `${index * 0.7}s`;

});



// ===============================
// Click sparkle effect
// ===============================

document.addEventListener("click", function(e){

    const sparkle = document.createElement("span");

    sparkle.className = "click-sparkle";

    sparkle.style.left = e.pageX + "px";
    sparkle.style.top = e.pageY + "px";

    document.body.appendChild(sparkle);


    setTimeout(() => {

        sparkle.remove();

    },800);

});



// ===============================
// Confetti Animation
// ===============================

function createConfetti(){

    const confettiBox = document.querySelector(".confetti");

    if (!confettiBox) return;


    for(let i = 0; i < 80; i++){

        let piece = document.createElement("span");

        piece.innerHTML = "🎉";

        piece.className = "confetti-piece";


        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDuration =
        (Math.random() * 3 + 2) + "s";


        confettiBox.appendChild(piece);


        setTimeout(() => {

            piece.remove();

        },5000);

    }

}

