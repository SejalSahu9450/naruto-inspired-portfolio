const petalContainer = document.createElement("div");
petalContainer.id = "petal-container";
document.body.appendChild(petalContainer);

function createPetal() {
    const petal = document.createElement("span");
    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (7 + Math.random() * 8) + "s";
    petal.style.animationDelay = Math.random() * 3 + "s";
    petal.style.opacity = 0.35 + Math.random() * 0.5;

    const size = 9 + Math.random() * 9;
    petal.style.width = size + "px";
    petal.style.height = size * 1.4 + "px";

    petalContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 16000);
}

for (let i = 0; i < 18; i++) {
    setTimeout(createPetal, i * 250);
}

setInterval(createPetal, 650);