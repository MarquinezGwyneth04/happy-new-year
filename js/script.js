const envelope = document.getElementById("envelope");
const container = document.getElementById("envelopeContainer");
const letter = document.getElementById("letter");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const closeBtn = document.getElementById("closeLetter");
const title = document.getElementById("title");
const instruction = document.getElementById("instruction");

let isOpening = false;
let heartInterval;

// Open Envelope
envelope.addEventListener("click", () => {

    if (isOpening) return;

    isOpening = true;
    envelope.classList.add("open");

    music.volume = 0.5;

    music.play().then(() => {
        musicBtn.textContent = "🔊 Music On";
    }).catch(() => {
        musicBtn.textContent = "▶ Play Music";
    });

    musicBtn.hidden = false;

    setTimeout(() => {

        container.hidden = true;
        instruction.hidden = true;
        title.hidden = true;
        letter.hidden = false;

        startHearts();

    }, 800);

});

// Floating Hearts
function createHeart() {

    const heart = document.createElement("span");

    const symbols = ["💗", "💕", "💖", "🌸", "💓"];

    heart.classList.add("heart");

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

function startHearts() {

    for (let i = 0; i < 15; i++) {
        createHeart();
    }

    heartInterval = setInterval(createHeart, 350);
}

// Music Control
musicBtn.addEventListener("click", async () => {
    try {
        if (music.paused) {
            await music.play();
            musicBtn.textContent = "🔊 Music On";
        } else {
            music.pause();
            musicBtn.textContent = "▶ Play Music";
        }
    } catch (error) {
        console.log("Music Error:", error);
        musicBtn.textContent = "Music file cannot be played";
    }
});

// Close Letter
closeBtn.addEventListener("click", () => {

    letter.hidden = true;
    container.hidden = false;
    title.hidden = false;
    instruction.hidden = false;

    envelope.classList.remove("open");

    music.pause();
    music.currentTime = 0;
    musicBtn.hidden = true;

    clearInterval(heartInterval);

    document.getElementById("hearts").innerHTML = "";

    isOpening = false;
});