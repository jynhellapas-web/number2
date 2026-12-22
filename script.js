
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const fullLetter = document.getElementById("fullLetter");
const music = document.getElementById("backgroundMusic");

openBtn.addEventListener("click", async () => {

    envelope.classList.add("open");

    openBtn.classList.add("hidden");
    closeBtn.classList.remove("hidden");

    fullLetter.classList.remove("hidden");

    try {
        music.volume = 0.4;
        await music.play();
    } catch (error) {
        console.log("Music could not play:", error);
    }

});

closeBtn.addEventListener("click", () => {

    envelope.classList.remove("open");

    fullLetter.classList.add("hidden");

    closeBtn.classList.add("hidden");
    openBtn.classList.remove("hidden");

    music.pause();
    music.currentTime = 0;

});

// Floating hearts

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 15 + 12) + "px";
    heart.style.animationDuration = (Math.random() * 5 + 5) + "s";

    document.querySelector(".floating-hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 500);
