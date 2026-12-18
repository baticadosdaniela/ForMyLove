function showPhoto(photo) {
    document.getElementById("photoModal").style.display = "flex";
    document.getElementById("modalImage").src = photo;
}

function closePhoto() {
    document.getElementById("photoModal").style.display = "none";
}

function openLetter() {
    document.getElementById("letterModal").style.display = "flex";
}

function closeLetter() {
    document.getElementById("letterModal").style.display = "none";
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePhoto();
        closeLetter();
    }
});

function createChristmasDecor() {
    const decor = document.createElement("div");

    const decorations = ["❤️", "💗", "🎁", "🎄", "✨"];

    decor.classList.add("floating-decor");

    decor.innerHTML = decorations[
        Math.floor(Math.random() * decorations.length)
    ];

    decor.style.left = Math.random() * 100 + "vw";
    decor.style.fontSize = (18 + Math.random() * 18) + "px";
    decor.style.animationDuration = (6 + Math.random() * 5) + "s";

    document.body.appendChild(decor);

    setTimeout(function() {
        decor.remove();
    }, 11000);
}

setInterval(createChristmasDecor, 900);

function createSnow() {
    const snow = document.createElement("div");

    snow.classList.add("snow");
    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (10 + Math.random() * 12) + "px";
    snow.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.body.appendChild(snow);

    setTimeout(function() {
        snow.remove();
    }, 10000);
}

setInterval(createSnow, 700);