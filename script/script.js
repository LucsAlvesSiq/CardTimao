const card = document.getElementById("card");

function aplicarRotacao(clientX, clientY) {
    const rotateY = (clientX / window.innerWidth - 0.5) * 30;
    const rotateX = -(clientY / window.innerHeight - 0.5) * 30;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

// Mouse
document.addEventListener("mousemove", (e) => {
    aplicarRotacao(e.clientX, e.clientY);
});

// Touch
document.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];

    aplicarRotacao(touch.clientX, touch.clientY);
}, { passive: true });

// Giroscópio
function iniciarGiroscopio() {
    window.addEventListener("deviceorientation", (event) => {
        if (event.beta === null || event.gamma === null) {
            return;
        }

        const rotateX = Math.max(-15, Math.min(15, -event.beta / 2));
        const rotateY = Math.max(-15, Math.min(15, event.gamma / 2));

        card.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    });
}

// iPhone
if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
) {

    document.addEventListener("click", async () => {
        try {
            const permission =
                await DeviceOrientationEvent.requestPermission();

            if (permission === "granted") {
                iniciarGiroscopio();
            }
        } catch (err) {
            console.error(err);
        }
    }, { once: true });

} else if ("DeviceOrientationEvent" in window) {
    iniciarGiroscopio();
}