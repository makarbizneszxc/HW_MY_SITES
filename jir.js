
function playMusic() {
    let music = document.getElementById("music");
    let btn = document.getElementById("btn");

    if (music.paused) {
        music.play();
        btn.textContent = "⏸ Выключить музыку";
    } else {
        music.pause();
        btn.textContent = "▶ Включить музыку";
    }
}
