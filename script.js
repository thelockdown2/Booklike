// ELEMENTS

const startScreen = document.getElementById("startScreen");
const openBook = document.getElementById("openBook");
const music = document.getElementById("bgMusic");
const liliesContainer = document.getElementById("lilies");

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

// START BUTTON

openBook.addEventListener("click", async () => {

  startScreen.style.opacity = "0";

  setTimeout(() => {
    startScreen.style.display = "none";
  }, 800);

  music.src = songs[0];
  music.volume = 0.5;

  try{
    await music.play();
  } catch(err){
    console.log(err);
  }

});

// CHANGE SONGS ON PAGE FLIP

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

// SONG FADE

function changeSong(index){

  fadeOut(music, 700, () => {

    music.src = songs[index];

    music.play();

    fadeIn(music, 700);

  });

}

function fadeOut(audio, duration, callback){

  let steps = 30;
  let stepTime = duration / steps;
  let step = audio.volume / steps;

  let fade = setInterval(() => {

    if(audio.volume - step > 0){
      audio.volume -= step;
    } else {
      audio.volume = 0;
      clearInterval(fade);
      callback();
    }

  }, stepTime);

}

function fadeIn(audio, duration){

  audio.volume = 0;

  let steps = 30;
  let stepTime = duration / steps;
  let step = 0.5 / steps;

  let fade = setInterval(() => {

    if(audio.volume + step < 0.5){
      audio.volume += step;
    } else {
      audio.volume = 0.5;
      clearInterval(fade);
    }

  }, stepTime);

}

// FALLING LILIES

function createLily(){

  const lily = document.createElement("div");

  lily.classList.add("lily");

  lily.innerHTML = "🌸";

  lily.style.left = Math.random() * window.innerWidth + "px";

  lily.style.animationDuration = (6 + Math.random() * 6) + "s";

  lily.style.fontSize = (25 + Math.random() * 30) + "px";

  liliesContainer.appendChild(lily);

  setTimeout(() => {
    lily.remove();
  }, 12000);

}

setInterval(createLily, 500);