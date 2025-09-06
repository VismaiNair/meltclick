// This script creates a full-screen rain overlay, a wind burst particle effect, and an interactive game loop.
// The game involves clicking a button to keep an ice cream cone from melting,
// with a movable shield to potentially block weather effects.

// Global variables for the game state.
let clickButton = document.getElementById("click-button");
let clickDisplayer = document.getElementById("clicks");
let counter = 0;
let PPSDisplayer = document.getElementById("PPS");
let levelDisplayer = document.getElementById("level");
let lastCount = 0;
let particlesPerSecond = 0;
let level = 4;
let iceCreamImg = document.getElementById("icecream-img");
let isPlaying = false;
let audio = null;

// The shield element and its properties.
const shield = new Image();
shield.id = "shield";
shield.src = "../media/shield-right.png"; // Initial image
shield.style.position = "absolute";
shield.style.width = "50px";
shield.style.height = "50px";
// Position the shield vertically centered.
shield.style.top = "50%";
shield.style.transform = "translateY(-50%)";
shield.style.right = "10px"; // Start on the right side
shield.style.zIndex = "1001"; // Make sure it's on top of other elements
// Initially hide the shield and remove it from the document body.
shield.style.display = "none";
// document.body.appendChild(shield); // Removed this line

// A function to handle the movement and image change of the shield.
function handleShieldMovement(e) {
  // Only allow movement if the shield is visible.
  if (shield.style.display === "none") {
    return;
  }
  // Get the current position of the shield and determine the step size.
  const shieldRect = shield.getBoundingClientRect();
  let currentRight = parseFloat(shield.style.right);
  const step = 20; // Increased step for a faster shield movement.

  // Update the shield's position based on the arrow key pressed.
  if (e.key === "ArrowLeft") {
    currentRight += step;
    shield.style.right = currentRight + "px";
  } else if (e.key === "ArrowRight") {
    currentRight -= step;
    // Prevent the shield from going off the right side of the screen.
    if (currentRight < 10) {
      currentRight = 10;
    }
    shield.style.right = currentRight + "px";
  }

  // Determine if the shield's left edge has crossed the center of the viewport.
  const viewportCenter = window.innerWidth / 2;
  const shieldLeftEdge = window.innerWidth - shieldRect.right;

  // Change the image source based on the shield's position.
  if (shieldLeftEdge > viewportCenter) {
    shield.src = "../media/shield-left.png";
  } else {
    shield.src = "../media/shield-right.png";
  }
}

// Add the keyboard event listener for the shield.
document.addEventListener("keydown", handleShieldMovement);

/**
 * Creates a full-screen rain overlay using a canvas element.
 */
function createRainOverlay() {
  // Add the shield to the document body and make it visible.
  document.body.appendChild(shield);
  shield.style.display = "block";

  const canvas = document.createElement("canvas");
  canvas.id = "rainOverlayCanvas";
  document.body.appendChild(canvas);
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "1000";

  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const raindrops = [];
  const numDrops = 200;

  class Raindrop {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.speed = Math.random() * 3 + 2;
      this.length = Math.random() * 10 + 10;
    }

    update() {
      this.y += this.speed;
      if (this.y > canvas.height) {
        this.y = -this.length;
        this.x = Math.random() * canvas.width;
      }
    }

    draw() {
      ctx.strokeStyle = "rgba(174, 194, 224, 0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x, this.y + this.length);
      ctx.stroke();
    }
  }

  for (let i = 0; i < numDrops; i++) {
    raindrops.push(new Raindrop());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    raindrops.forEach((drop) => {
      drop.update();
      drop.draw();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  animate();
}

/**
 * Creates a burst of "wind" particles.
 * @param {number} particleCount The number of particles to create.
 */
function createWindBurst(particleCount) {
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "wind-particle";
    const size = Math.random() * 6 + 2;
    const startY = Math.random() * window.innerHeight;
    const animationDuration = 3000 + Math.random() * 4000;
    const delay = Math.random() * 500;

    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.position = "fixed";
    particle.style.left = "-10px";
    particle.style.top = startY + "px";
    particle.style.backgroundColor = "rgba(255, 255, 255, 0.8)";
    particle.style.borderRadius = "50%";
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "1000";
    particle.style.animation = `windParticleFloat ${animationDuration}ms linear ${delay}ms`;

    document.body.appendChild(particle);

    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
      }
    }, animationDuration + delay + 100);
  }
  console.log(`Created ${particleCount} wind particles!`);
}

/**
 * Updates the ice cream image based on the current game level.
 * @param {number} newLevel The new level of the game.
 * @returns {string} The image path for the new level.
 */
function updateLevel(newLevel) {
  switch (newLevel) {
    case 4:
      return "../media/icecream-3-scoops.png";
    case 3:
      return "../media/icecream-2-scoops.png";
    case 2:
      return "../media/icecream-1-scoops.png";
    case 1:
      return "../media/icecream-cone.png";
    case 0:
      return "../media/game-over.png";
    default:
      return "../media/icecream-3-scoops.png";
  }
}

iceCreamImg.src = updateLevel(4);
/**
 * Handles the flashing lightning effect.
 */
function flashLightning() {
  const sideNumber = Math.round(Math.random());
  const sidePosition = sideNumber === 0 ? "10%" : "80%";
  const isProtected = checkShieldPosition(sideNumber);

  // If the shield is not on the correct side, the level goes down.
  if (!isProtected) {
    level--;
    levelDisplayer.innerHTML = level;
    iceCreamImg.src = updateLevel(level);
  }

  const lightningBolt = new Image();
  lightningBolt.src = "lightning.svg";
  lightningBolt.id = "lightningBolt";
  lightningBolt.style.position = "fixed";
  lightningBolt.style.top = "50%";
  lightningBolt.style.transform = "translateY(-50%)";
  lightningBolt.style.zIndex = "1002";
  lightningBolt.style.pointerEvents = "none";

  const exclamation = new Image();
  exclamation.src = "exclamation.svg";
  exclamation.id = "exclamationMark";
  exclamation.style.position = "fixed";
  exclamation.style.top = "45%";
  exclamation.style.transform = "translateY(-50%)";
  exclamation.style.zIndex = "1002";
  exclamation.style.pointerEvents = "none";

  // Set both elements to the same side
  exclamation.style.left = sidePosition;
  lightningBolt.style.left = sidePosition;
  
  document.body.appendChild(exclamation);

  setTimeout(() => {
    document.body.appendChild(lightningBolt);
    if (exclamation.parentNode) {
      exclamation.parentNode.removeChild(exclamation);
    }
    setTimeout(() => {
      if (lightningBolt.parentNode) {
        lightningBolt.parentNode.removeChild(lightningBolt);
      }
    }, 500);
  }, 200); // Exclamation mark stays for 200ms
}

/**
 * Checks if the shield is on the same side as the lightning.
 * @param {number} sideNumber 0 for left, 1 for right.
 * @returns {boolean} True if the shield is protecting, false otherwise.
 */
function checkShieldPosition(sideNumber) {
  const shieldRect = shield.getBoundingClientRect();
  const shieldCenter = shieldRect.left + shieldRect.width / 2;
  const viewportCenter = window.innerWidth / 2;

  // The lightning is on the left (sideNumber === 0) if the lightning's position is less than the center.
  // The lightning is on the right (sideNumber === 1) if the lightning's position is greater than the center.

  // Shield is on the left if its center is to the left of the screen center.
  const isShieldOnLeft = shieldCenter < viewportCenter;
  // Shield is on the right if its center is to the right of the screen center.
  const isShieldOnRight = shieldCenter >= viewportCenter;

  // If lightning is on the left (sideNumber 0) and shield is on the left, it's protected.
  // If lightning is on the right (sideNumber 1) and shield is on the right, it's protected.
  return (sideNumber === 0 && isShieldOnLeft) || (sideNumber === 1 && isShieldOnRight);
}

// Game logic starts here.
if (clickButton && clickDisplayer && PPSDisplayer) {
  clickButton.addEventListener("click", function () {
    counter++;
    clickDisplayer.innerHTML = counter;
    createWindBurst(30);
  });

  setInterval(() => {
    let currentCount = counter;
    let clicksInInterval = currentCount - lastCount;
    particlesPerSecond = clicksInInterval / 2;
    PPSDisplayer.innerHTML = particlesPerSecond;

    if (particlesPerSecond < 1) {
      level--;
      levelDisplayer.innerHTML = level;
    }

    lastCount = currentCount;
    const newImagePath = updateLevel(level);
    iceCreamImg.src = newImagePath;

    if (level <= 0) {
      clickButton.disabled = true;
      clickButton.innerHTML = "Game Over";
      clickButton.style.backgroundColor = "gray";
      clickButton.style.cursor = "not-allowed";
      console.log("Game Over! No more clicks allowed.");
      // Redirect to game over page instead of showing alert
      window.location.href = "game_over.html";
    }
  }, 2000);
}

// Check for a chance of rain at the start.
const rainChance = Math.floor(Math.random() * 3) + 1;
if (rainChance === 3) {
  createRainOverlay();
  console.log("It's Raining! Rain overlay activated.");
  flashLightning();
}

// Handles the music playback.
let soundButton = document.getElementById("sound-button");
if (soundButton) {
  soundButton.addEventListener("click", function () {
    if (!audio) {
      audio = new Audio("../media/game-music.wav");
      audio.loop = true;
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

    if (!isPlaying) {
      audio.play().catch(function (error) {
        console.error("Failed to play audio:", error);
      });
    } else {
      audio.pause();
    }
  });
}