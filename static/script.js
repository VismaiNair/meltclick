let clickButton = document.getElementById("click-button");
let clickDisplayer = document.getElementById("clicks");
let counter = 0;

clickButton.addEventListener("click", function() {
    counter++;
    clickDisplayer.innerHTML = counter;
});

