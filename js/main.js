//Inner HTML variables
const innerBodyBlur = document.querySelector("#innerBodyBlur");
const innerResultDiv = document.querySelector("#innerResultDiv");
const innerResultDivImg = document.querySelector("#innerResultDivImg");
const webSite = document.querySelector("#webSite");
const innerArrow = document.querySelector("#innerArrow");
const innerInstructionDropdownText = document.querySelector("#innerInstructionDropdownText");
const innerPlayButton = document.querySelector("#innerPlayButton");
const innerMain = document.querySelector("#innerMain");
const submitThrower = document.querySelector("#submitThrower");
const innerInput = document.querySelector("#innerInput");
const innerUsedNumbers = document.querySelector("#innerUsedNumbers");
const innerRemainingAttemps = document.querySelector("#innerRemainingAttemps");
const innerSuggestionText = document.querySelector("#innerSuggestionText");
const innerAccuracyIndicator = document.querySelector("#innerAccuracyIndicator");

//Changeable Values
const minNumber = 0;
const maxNumber = 100;
const Attemps = 7;

//JS variables
const usedNumbers = [];
let generatedNumber;
let inputNumber;
let counter = 0;

innerInstructionDropdownText.innerHTML += Attemps + " tentativi.";
document.querySelector("#innerMinNumber").innerHTML = minNumber;
document.querySelector("#innerMaxNumber").innerHTML = maxNumber;
innerInput.value = 0;
innerRemainingAttemps.innerHTML = Attemps;

function showResult(outcome) {
    if (outcome == "lose") {
        innerResultDivImg.src = "/images/LoseBackground.png";
        endGameAdder();
        innerMain.classList.add("mainLose");
        innerRemainingAttemps.classList.add("lose");
        innerSuggestionText.innerHTML = "hai perso!";
        innerSuggestionText.classList.add("lose");
    } else if (outcome == "win") {
        innerResultDivImg.src = "/images/WinBackground.png";
        endGameAdder();
        innerMain.classList.add("mainWin");
        innerRemainingAttemps.classList.add("win");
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

innerArrow.addEventListener("click", () => {
    innerArrow.classList.toggle("instructionDropdown");
    innerInstructionDropdownText.classList.toggle("popUp");
});

innerPlayButton.addEventListener("click", () => {
    if (innerPlayButton.classList.contains("endGame")) {
        window.location.reload();
        return;
    }
    // La partita e' gia iniziata: la classe opacity1 la segnala
    if (innerMain.classList.contains("opacity1")) return;
    innerMain.classList.add("opacity1");
    generatedNumber = Math.round(Math.random() * (maxNumber - minNumber) + minNumber);
    console.log("Il numero randomico è: " + generatedNumber);
});

function endGameAdder() {
    innerPlayButton.innerHTML += " ancora";
    innerPlayButton.classList.add("endGame");
    submitThrower.classList.add("endGame");
}

submitThrower.addEventListener("submit", (e) => {
    e.preventDefault();
    if (submitThrower.classList.contains("endGame")) {
        document.querySelector("#innerEndGameText").classList.add("popUp");
        return;
    }
    inputNumber = parseInt(innerInput.value);
    if (!inputNumberManager()) return;
    accuracyPropertyManager();
    counter += 1;
    innerRemainingAttemps.innerHTML = Attemps - counter;
});

// Ritorna false se il tentativo non e' valido (non viene conteggiato)
function inputNumberManager() {
    if (counter + 1 > Attemps) {
        showResult("lose");
        return false;
    }

    innerSuggestionText.classList.add("popUp");
    innerMain.classList.remove("mainError");
    innerSuggestionText.classList.remove("error");

    if (usedNumbers.includes(inputNumber)) {
        innerMain.classList.add("mainError");
        innerSuggestionText.innerHTML = "Il numero inserito e <strong>gia presente ! </strong>";
        innerSuggestionText.classList.add("error");
        innerAccuracyIndicator.classList.add("accuracyIndicatorError");
        innerUsedNumbers.innerHTML = usedNumbers.map((n) => `<span class="${n === inputNumber ? "lose" : ""}">${n}</span>`).join(" - ");
        return false;
    }

    innerUsedNumbers.classList.remove("lose");

    if (inputNumber > maxNumber || inputNumber < minNumber) {
        innerMain.classList.add("mainError");
        innerSuggestionText.innerHTML = "il numero inserito e <strong>OUT OF RANGE !</strong>";
        innerSuggestionText.classList.add("error");
        innerAccuracyIndicator.classList.add("accuracyIndicatorError");
        return false;
    }

    innerResultDiv.classList.add("resultDivStandard");
    innerSuggestionText.classList.remove("lose");
    innerAccuracyIndicator.classList.remove("accuracyIndicatorError");
    usedNumbers.push(inputNumber);

    innerUsedNumbers.innerHTML = usedNumbers.map((n) => `<span>${n}</span>`).join(" - ");

    if (inputNumber === generatedNumber) {
        showResult("win");
    } else if (!Number.isNaN(inputNumber)) {
        innerSuggestionText.innerHTML = `il numero che cerchi è <strong> ${inputNumber < generatedNumber ? "maggiore" : "minore"} di quello inserito </strong>`;
        showResult("none");
    }
    return true;
}

function accuracyPropertyManager() {
    const accuracy = Math.abs((((inputNumber - minNumber) / (generatedNumber - minNumber)) * 50));
    innerAccuracyIndicator.style.setProperty("--accuracy", accuracy + "%");
}
