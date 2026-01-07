let audio = document.querySelector("#audio");
let volinput = document.querySelector("#volumeInp");
let timeinput = document.querySelector("#timeInp");
let speed = document.querySelector("#speed");
let muteaudio = document.querySelector("#muted");
let currentTimeDisplay = document.querySelector("#currentTime");

function playAud() {
    if (audio.paused)
        audio.play();
}

function pauseAud() {
    audio.pause();
}

volinput.addEventListener("input", function () {
    audio.volume = volinput.value;
});

timeinput.addEventListener("input", function () {
    audio.currentTime = timeinput.value;
});

audio.addEventListener("loadedmetadata", function () {
    timeinput.max = audio.duration;
});

audio.addEventListener("timeupdate", function () {
    timeinput.value = audio.currentTime;
});

speed.addEventListener("change", function () {
    audio.playbackRate = this.value;
});

function MuteSound(){
    audio.muted = !audio.muted;
}

audio.addEventListener("timeupdate", function () {
    timeinput.value = audio.currentTime;
    
    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);
    currentTimeDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
});


let tracks =[
    "Images/019.mp3",
    "Images/031.mp3",
    "Images/38n.mp3"
]

let currentSound = 0 ;
function loadSound(index)
{
    audio.src = tracks[index];
    audio.load();
}

function NextAud()
{
    currentSound++;
    if(currentSound >= tracks.length)
     currentSound=0;
    
    loadSound(currentSound);
    audio.play();
}

function PrevAud()
{
    currentSound--;
    if(currentSound < 0)
        currentSound= tracks.length-1;

    loadSound(currentSound);
    audio.play();
}
loadSound(currentSound);


