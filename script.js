// script.js

const startScreen = document.getElementById("startScreen");
const openBook = document.getElementById("openBook");
const music = document.getElementById("bgMusic");

// SONGS
const songs = [
  "song1.mp3",
  "song2.mp3",
  "song3.mp3",
  "song4.mp3"
];

// PAGE FLIP
const pageFlip = new St.PageFlip(
  document.getElementById("book"),
  {
    width: 900,
    height: 600,
    size: "stretch",
    minWidth: 300,
    maxWidth: 1200,
    minHeight: 400,
    maxHeight: 800,
    showCover: true,
    mobileScrollSupport: false
  }
);

pageFlip.loadFromHTML(document.querySelectorAll(".page"));

// START
openBook.addEventListener("click", () => {

  startScreen.style.display = "none";

  // PLAY FIRST SONG
  music.src = songs[0];
  music.volume = 0.5;

  music.play().catch(() => {
    console.log("Autoplay blocked.");
  });

});

// CHANGE MUSIC ON PAGE TURN

pageFlip.on("flip", (e) => {

  const page = e.data;

  if(page === 0){
    changeSong(0);
  }

  if(page === 1){
    changeSong(1);
  }

  if(page === 2){
    changeSong(2);
  }

  if(page === 3){
    changeSong(3);
  }

});

// FADE SONG FUNCTION

function changeSong(index){

  fadeOut(music, 500, () => {

    music.src = songs[index];

    music.play();

    fadeIn(music, 500);

  });

}

function fadeOut(audio, duration, callback){

  let step = audio.volume / (duration / 50);

  let fade = setInterval(() => {

    if(audio.volume - step > 0){
      audio.volume -= step;
    } else {
      audio.volume = 0;
      clearInterval(fade);
      callback();
    }

  }, 50);

}

function fadeIn(audio, duration){

  audio.volume = 0;

  let step = 0.5 / (duration / 50);

  let fade = setInterval(() => {

    if(audio.volume + step < 0.5){
      audio.volume += step;
    } else {
      audio.volume = 0.5;
      clearInterval(fade);
    }

  }, 50);

}