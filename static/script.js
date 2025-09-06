let clickButton = document.getElementById("click-button");
let clickDisplayer = document.getElementById("clicks");
let soundButton = document.getElementById("sound-button");
let counter = 0;
let audio = null;
let isPlaying = false; // Track playing state manually

clickButton.addEventListener("click", function () {
  counter++;
  clickDisplayer.innerHTML = counter;
});

soundButton.addEventListener("click", function () {
  // Initialize audio if it doesn't exist
  if (!audio) {
    audio = new Audio("../media/game-music.wav");
    audio.loop = true;

    // Add event listeners to track state changes
    audio.addEventListener("play", function () {
      isPlaying = true;
      soundButton.innerHTML = "music_off";
    });

    audio.addEventListener("pause", function () {
      isPlaying = false;
      soundButton.innerHTML = "music";
    });

    audio.addEventListener("ended", function () {
      isPlaying = false;
      soundButton.innerHTML = "music";
    });
  }

  // Toggle play/pause based on our tracked state
  if (!isPlaying) {
    audio.play().catch(function (error) {
      console.error("Failed to play audio:", error);
    });
    // Note: Icon change handled in 'play' event listener above
  } else {
    audio.pause();
    // Note: Icon change handled in 'pause' event
  }
});
