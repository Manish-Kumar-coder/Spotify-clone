let songs = [
    {
        title: "Tera Pyaar Mera Junoon",
        file: "1.mp3",
        cover: "cover1.jpg"
    },
    {
        title: "Teri Ye Adda",
        file: "2.mp3",
        cover: "cover2.jpg"
    },
    {
        title: "True Love",
        file: "3.mp3",
        cover: "cover3.jpg"
    }
];

let audio = new Audio();
let currentSong = 0;

let songList = document.getElementById("songList");
let progressBar = document.getElementById("progressBar");
let volumeControl = document.getElementById("volumeControl");
let playBtn = document.getElementById("playBtn");

let currentCover = document.getElementById("currentCover");
let currentTitle = document.getElementById("currentTitle");
let timer = document.getElementById("timer");

/* Generate Song Cards */
songs.forEach((song, index) => {
    let card = document.createElement("div");
    card.classList.add("song-card");
    card.innerHTML = `
        <img src="${song.cover}">
        <p>${song.title}</p>
    `;
    card.onclick = () => playSong(index);
    songList.appendChild(card);
});

function playSong(index) {
    currentSong = index;
    audio.src = songs[index].file;
    audio.play();

    currentCover.src = songs[index].cover;
    currentTitle.innerText = songs[index].title;

    document.querySelectorAll(".song-card").forEach(card => {
        card.classList.remove("playing");
    });

    songList.children[index].classList.add("playing");
    playBtn.innerText = "⏸";
}

function playPause() {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = "⏸";
    } else {
        audio.pause();
        playBtn.innerText = "▶";
    }
}

function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    playSong(currentSong);
}

function previousSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    playSong(currentSong);
}

/* Progress */
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progressBar.value = (audio.currentTime / audio.duration) * 100;

        let currentMin = Math.floor(audio.currentTime / 60);
        let currentSec = Math.floor(audio.currentTime % 60);
        let totalMin = Math.floor(audio.duration / 60);
        let totalSec = Math.floor(audio.duration % 60);

        if (currentSec < 10) currentSec = "0" + currentSec;
        if (totalSec < 10) totalSec = "0" + totalSec;

        timer.innerText = `${currentMin}:${currentSec} / ${totalMin}:${totalSec}`;
    }
});

progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

/* Volume */
volumeControl.value = 1;
audio.volume = 1;

volumeControl.addEventListener("input", () => {
    audio.volume = volumeControl.value;
});