// Efeito Typewriter
const text = "Hello World c:";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 120);
    }
}

// Funções de Áudio
const music = document.getElementById("bgMusic");
const muteBtn = document.getElementById("muteBtn");

// Tenta tocar a música ao primeiro clique no site (browsers exigem isso)
document.body.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        music.volume = 0.5; // Volume inicial em 50%
    }
}, { once: true });

function changeVolume(amount) {
    let newVolume = music.volume + amount;
    if (newVolume >= 0 && newVolume <= 1) {
        music.volume = newVolume;
    }
}

function toggleMute() {
    music.muted = !music.muted;
    muteBtn.innerHTML = music.muted ? "[ UNMUTE ]" : "[ MUTE ]";
}

window.onload = () => {
    setTimeout(typeWriter, 800);
};