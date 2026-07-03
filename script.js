// =======================================
// Elements
// =======================================

const bars = document.querySelectorAll(".visualizer span");

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const downloadBtn = document.getElementById("download");

const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

const heart = document.querySelector(".heart");

// =======================================
// Songs
// =======================================

const songs = [

{
    title: "Toh Phir Aao",
    artist: "Mustafa Zahid",
    src: "songs/song1.mp3",
    cover: "images/cover.jpg"
},

{
    title: "Hypnotic",
    artist: "Deep Dhaliwal",
    src: "songs/song2.mp3",
    cover: "images/cover.jpg"
},

{
    title: "AKHIYAN",
    artist: "Talwiinder (with NDS)",
    src: "songs/song3.mp3",
    cover: "images/cover.jpg"
},

{
    title: "Sitaare",
    artist: "Arijit Singh",
    src: "songs/song4.mp3",
    cover: "images/cover.jpg"
},

{
    title: "Tujhe Sochta Hoon",
    artist: "KK (Krishnakumar Kunnath)",
    src: "songs/song5.mp3",
    cover: "images/cover.jpg"
}

];

// =======================================
// Variables
// =======================================

let songIndex = 0;
let isPlaying = false;
let repeatSong = false;
let shuffleMode = false;
let liked = false;

// =======================================
// Load Song
// =======================================

function loadSong(song){

    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;

    downloadBtn.href = song.src;
    downloadBtn.download = song.title + ".mp3";

}

loadSong(songs[songIndex]);

// =======================================
// Play Song
// =======================================

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fas fa-pause"></i>';

    bars.forEach(bar=>{

        bar.style.animationPlayState =
        "running";

    });

}

// =======================================
// Pause Song
// =======================================

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fas fa-play"></i>';

    bars.forEach(bar=>{

        bar.style.animationPlayState =
        "paused";

    });

}

// =======================================
// Play Button
// =======================================

playBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }

    else{

        playSong();

    }

});

// =======================================
// Next Song
// =======================================

function nextSong(){

    if(shuffleMode){

        songIndex =
        Math.floor(Math.random()*songs.length);

    }

    else{

        songIndex++;

        if(songIndex >= songs.length){

            songIndex = 0;

        }

    }

    loadSong(songs[songIndex]);

    playSong();

}

nextBtn.addEventListener("click",nextSong);

// =======================================
// Previous Song
// =======================================

function prevSong(){

    songIndex--;

    if(songIndex < 0){

        songIndex = songs.length - 1;

    }

    loadSong(songs[songIndex]);

    playSong();

}

prevBtn.addEventListener("click",prevSong);

// =======================================
// Shuffle
// =======================================

shuffleBtn.addEventListener("click",()=>{

    shuffleMode = !shuffleMode;

    shuffleBtn.style.color =
    shuffleMode ? "#4ea8ff" : "white";

});
// =======================================
// Repeat
// =======================================

repeatBtn.addEventListener("click",()=>{

    repeatSong = !repeatSong;

    repeatBtn.style.color =
    repeatSong ? "#4ea8ff" : "white";

});

// =======================================
// Like Button (FIXED)
// =======================================

heart.addEventListener("click",()=>{

    liked = !liked;

    if(liked){

        // Empty → Filled Red

        heart.classList.remove("far");
        heart.classList.add("fas");

        heart.style.color = "#ff2d55";

    }

    else{

        // Filled → Empty

        heart.classList.remove("fas");
        heart.classList.add("far");

        heart.style.color = "white";

    }

});

// =======================================
// Progress Update
// =======================================

audio.addEventListener("timeupdate",()=>{

    const current = audio.currentTime;
    const total = audio.duration;

    if(total){

        const percent =
        (current / total) * 100;

        progress.value = percent;

        progress.style.background =
        `linear-gradient(to right,
        #4ea8ff ${percent}%,
        #2d364b ${percent}%)`;

    }

    currentTime.textContent =
    formatTime(current);

    duration.textContent =
    formatTime(total);

});

// =======================================
// Format Time
// =======================================

function formatTime(time){

    if(isNaN(time)) return "0:00";

    const minutes =
    Math.floor(time / 60);

    const seconds =
    Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}

// =======================================
// Seek Song
// =======================================

progress.addEventListener("input",()=>{

    if(audio.duration){

        audio.currentTime =
        (progress.value / 100) *
        audio.duration;

    }

});

// =======================================
// Volume Function (FIXED)
// =======================================

function updateVolumeBar(){

    let percent = volume.value * 100;

    volume.style.background =
    `linear-gradient(to right,
    #4ea8ff ${percent}%,
    #2d364b ${percent}%)`;

}

// Initial Volume

audio.volume = 1;
volume.value = 1;
updateVolumeBar();

// Volume Slider

volume.addEventListener("input",()=>{

    audio.volume = volume.value;

    updateVolumeBar();

});

// =======================================
// Song Duration
// =======================================

audio.addEventListener("loadedmetadata",()=>{

    duration.textContent =
    formatTime(audio.duration);

});

// =======================================
// Song End
// =======================================

audio.addEventListener("ended",()=>{

    if(repeatSong){

        audio.currentTime = 0;

        playSong();

    }

    else{

        nextSong();

    }

});

// =======================================
// Keyboard Shortcuts
// =======================================

document.addEventListener("keydown",(e)=>{

    if(e.target.tagName === "INPUT")
    return;

    switch(e.code){

        case "Space":

            e.preventDefault();

            if(isPlaying){

                pauseSong();

            }

            else{

                playSong();

            }

        break;

        case "ArrowRight":

            nextSong();

        break;

        case "ArrowLeft":

            prevSong();

        break;

        case "ArrowUp":

            if(audio.volume < 1){

                audio.volume += 0.1;

                volume.value = audio.volume;

                updateVolumeBar();

            }

        break;

        case "ArrowDown":

            if(audio.volume > 0){

                audio.volume -= 0.1;

                volume.value = audio.volume;

                updateVolumeBar();

            }

        break;

    }

});

// =======================================
// Double Click Cover
// =======================================

cover.addEventListener("dblclick",()=>{

    nextSong();

});

// =======================================
// Download Animation
// =======================================

downloadBtn.addEventListener("click",()=>{

    downloadBtn.style.transform =
    "scale(0.9)";

    setTimeout(()=>{

        downloadBtn.style.transform =
        "scale(1)";

    },200);

});

// =======================================
// Initial Progress
// =======================================

progress.style.background =
"linear-gradient(to right,#4ea8ff 0%,#2d364b 0%)";