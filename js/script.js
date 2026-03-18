// header start //

window.addEventListener("scroll", function () {
  let header = document.querySelector(".header");
  let anchor = document.querySelector("#anchor");


  header.classList.toggle("active", window.scrollY > 0);

  anchor.classList.toggle("active", window.scrollY > 500);
});

// header end //

const video = document.getElementById("heroVideo");
const playBtn = document.getElementById("playBtn");

video.pause();

playBtn.addEventListener("click", () => {
  video.play();
  playBtn.style.display = "none";
});

video.addEventListener("click", () => {
  if (video.play) {
    video.pause();
    playBtn.style.display = "flex";
  }
});
