//Inner HTML variables
let innerBodyBlur = document.querySelector("#innerBodyBlur");
let innerResultDiv = document.querySelector("#innerResultDiv");
let innerResultDivImg = document.querySelector("#innerResultDivImg");
let webSite = document.querySelector("#webSite");
let innerArrow = document.querySelector("#innerArrow");
let innerDropdownText = document.querySelector("#innerDropdownText");
let innerPlayButton = document.querySelector("#innerPlayButton");
let innerMain = document.querySelector("#innerMain");
let submitThrower = document.querySelector("#submitThrower");
let innerRemainingAttemps = document.querySelector("#innerRemainingAttemps");
let innerSuggestionText = document.querySelector("#innerSuggestionText");
let innerAccuracyIndicator = document.querySelector("#innerAccuracyIndicator");

//Changeable Values
let minNumber = 0;
let maxNumber = 100;
let Attemps = 7;

//JS variables
let dropDownStatus = false;
let generatedNumber;
let inputNumber;
let counter = 0;
let usedNumbers = [];

//CSS Applied Variable
let JSaccuracy;

innerDropdownText.innerHTML += Attemps + " tentativi.";
document.querySelector("#innerMinNumber").innerHTML = minNumber;
document.querySelector("#innerMaxNumber").innerHTML = maxNumber;
document.querySelector("#innerInput").value = 0;
innerRemainingAttemps.innerHTML = Attemps;

function showResult(outcome) {
    if (outcome == "lose") {
        innerResultDivImg.src = "/images/LoseBackground.png";
        endGameAdder();
        innerMain.classList.add("mainLose");
        innerRemainingAttemps.style.color = "red";
        innerSuggestionText.innerHTML = "hai perso!";
        innerSuggestionText.classList.add("lose");
    } else if (outcome == "win") {
        innerResultDivImg.src = "/images/WinBackground.png";
        endGameAdder();
        innerMain.classList.add("mainWin");
        innerRemainingAttemps.style.color = "green";
        innerSuggestionText.innerHTML = "hai vinto!";
        innerSuggestionText.classList.add("win");
    } else {
        innerAccuracyIndicator.classList.add("popUp");
        return;
    }
    innerBodyBlur.classList.add("popUp");
    innerResultDiv.classList.add("popUp");
    webSite.inert = true;
    innerAccuracyIndicator.querySelector("p").classList.add(outcome);
    setTimeout(() => {
        innerBodyBlur.classList.remove("popUp");
        innerResultDiv.classList.remove("popUp");
        webSite.inert = false;
    }, 2500);
}

function dropdownManager() {
    innerArrow.classList.toggle("dropdown");
    innerDropdownText.classList.toggle("popUp");
}

innerArrow.addEventListener("click", () => dropdownManager());

function gameStart() {
    generatedNumber = Math.round(Math.random() * (maxNumber - minNumber) + minNumber);
}

innerPlayButton.addEventListener("click", () => {
    if (innerPlayButton.classList.contains("endGame")) {
        window.location.reload();
        return;
    }
    if (dropDownStatus === true) {
        return;
    }
    dropDownStatus = true;
    playSection();
    gameStart();
    console.log("Il numero randomico è: " + generatedNumber);
});

function endGameAdder() {
    innerPlayButton.innerHTML += " ancora";
    innerPlayButton.classList.add("endGame");
    submitThrower.classList.add("endGame");
}

function endGame() {
    if (submitThrower.classList.contains("endGame")) {
        document.querySelector("#innerEndGameText").classList.add("popUp");
        return;
    }
}

function playSection() {
    innerMain.classList.add("opacity1");
}

submitThrower.addEventListener("submit", (e) => {
    e.preventDefault();
    if (submitThrower.classList.contains("endGame")) {
        endGame();
        return;
    }
    inputNumber = parseInt(document.querySelector("#innerInput").value);
    if (inputNumberManager() == -1) return;
    accuracyPropertyManager();
    counter += 1;
    innerRemainingAttemps.innerHTML = Attemps - counter;
});

function inputNumberManager() {
    if (counter + 1 > Attemps) {
        showResult("lose");
        return -1;
    }

    innerSuggestionText.classList.add("popUp");

    if (usedNumbers.includes(inputNumber)) {
        innerMain.classList.add("mainError");
        innerSuggestionText.innerHTML = "Il numero inserito <strong>gia presente ! </strong>";
        innerSuggestionText.classList.add("error");
        innerAccuracyIndicator.classList.add("accuracyIndicatorError");

        document.querySelector("#innerUsedNumbers").innerHTML = usedNumbers.map((n) => `<span class="${n === inputNumber ? "lose" : ""}">${n}</span>`).join(" - ");

        return -1;
    }

    document.querySelectorAll("#innerUsedNumbers").forEach((span) => {
        span.classList.remove("lose");
    })

    if (inputNumber > maxNumber || inputNumber < minNumber) {
        innerMain.classList.add("mainError");
        innerSuggestionText.innerHTML = "il numero inserito e <strong>OUT OF RANGE !</strong>";
        innerSuggestionText.classList.add("error");
        innerAccuracyIndicator.classList.add("accuracyIndicatorError");
        return -1;
    }

    innerResultDiv.classList.add("resultDivStandard");
    innerSuggestionText.classList.remove("lose");
    innerAccuracyIndicator.classList.remove("accuracyIndicatorError");
    usedNumbers.push(inputNumber);

    document.querySelector("#innerUsedNumbers").innerHTML = usedNumbers.map((n) => `<span>${n}</span>`).join(" - ");

    if (inputNumber === generatedNumber) {
        showResult("win");
        accuracyPropertyManager();
        return;
    }

    if (inputNumber < generatedNumber) {
        innerSuggestionText.innerHTML = "il numero che cerchi è <strong> maggiore di quello inserito <strong>";
        showResult("none");
        accuracyPropertyManager();
        return;
    }

    if (inputNumber > generatedNumber) {
        innerSuggestionText.innerHTML = "il numero che cerchi è <strong> minore di quello inserito <strong>";
        showResult("none");
        accuracyPropertyManager();
        return;
    }
}

function accuracyPropertyManager() {
    JSaccuracy = Math.abs((((inputNumber - minNumber) / (generatedNumber - minNumber)) * 50));
    innerAccuracyIndicator.style.setProperty("--accuracy", JSaccuracy + "%");
}
