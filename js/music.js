const song = document.getElementById("song");
const playBtn = document.getElementById("playBtn");
const album = document.querySelector(".album");
const progress = document.getElementById("progress");

playBtn.addEventListener("click", () => {

    if(song.paused){

        song.play();

        playBtn.textContent="⏸";

        album.classList.add("playing");

    }else{

        song.pause();

        playBtn.textContent="▶";

        album.classList.remove("playing");

    }

});

song.addEventListener("timeupdate",()=>{

    progress.max=song.duration;

    progress.value=song.currentTime;

});

progress.addEventListener("input",()=>{

    song.currentTime=progress.value;

});