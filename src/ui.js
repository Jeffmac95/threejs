export default class UI {
    constructor() {
        this.screens = {
            menu: document.getElementById("menu"),
            paused: document.getElementById("paused"),
            gameover: document.getElementById("game-over")
        };
        this.play30Btn = document.getElementById("play-30");
        this.play60Btn = document.getElementById("play-60");
        this.restartBtn = document.getElementById("restart");
        this.finalScore = document.getElementById("final-score");
        this.finalAccuracy = document.getElementById("final-accuracy");
        this.finalPrecision = document.getElementById("final-precision");
        this.timeEl = document.getElementById("time");
        this.hud = document.getElementById("hud");
        this.resumeBtn = document.getElementById("resume");
        this.quitBtn = document.getElementById("quit");
        this.toMainMenu = document.getElementById("to-main-menu");
    }

    show(state) {
        for (const [name, el] of Object.entries(this.screens)) {
            el.classList.toggle("hidden", name !== state);
        }
    }

    setTime(seconds) {
        this.timeEl.textContent = seconds;
    }
}