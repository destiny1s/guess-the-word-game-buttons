//The empty paragraph where the word in progress will appear.
const wordInProgress = document.querySelector(".word-in-progress");
//The paragraph where the remaining guesses will display.
const remainingGuessesElement = document.querySelector(".guessesRemainingCount");
//The span inside the paragraph where the remaining guesses will display.
const remainingGuessesSpan = document.querySelector(".guessesRemainingCount span");
//message that displays if the letter guessed was correct or incorrect.
const message = document.querySelector(".message");
//The hidden button that will appear prompting the player to play again.
const playAgainButton = document.querySelector(".play-again");
//Container to hold all of the letter buttons
const letterContainer = document.querySelector("#letter-container");

//Global variables
//placeholder word for the word that is being guessed.
let word = "magnolia";
//Global variable for the number of guesses a player can make
let remainingGuesses = 8;
let revealWord = [];

//Initialize Game
const initGame = () => {
    revealWord = Array(word.length).fill("●")
    wordInProgress.innerText = revealWord.join("");
    remainingGuessesSpan.innerText = `${remainingGuesses} guesses`;
    message.innerText = "";
    letterContainer.innerHTML = ""; //Clear old buttons
    playAgainButton.classList.remove("show");
    wordInProgress.classList.remove("revealed");
    wordInProgress.classList.remove("hide");

    createLetterButtons();
};

//Async function to retrieve list of words
const getWord = async function () {
    const res = await fetch("https://gist.githubusercontent.com/skillcrush-curriculum/7061f1d4d3d5bfe47efbfbcfe42bf57e/raw/5ffc447694486e7dea686f34a6c085ae371b43fe/words.txt");
    const words = await res.text();
    const wordArray = words.split("\n");
    const randomIndex = Math.floor(Math.random() * wordArray.length);
    word = wordArray[randomIndex].trim().toUpperCase();
    //console.log("word", word);
    remainingGuesses = 8;
    initGame();
};

// Create letter buttons
const createLetterButtons = () => {
    for (let i = 65; i < 91; i++) {
        const button = document.createElement("button");
        button.classList.add("letters");
        button.innerText = String.fromCharCode(i);

        button.addEventListener("click", () => handleGuess(button));

        letterContainer.appendChild(button);
    }
};

// Handle guess
const handleGuess = (button) => {
    const guess = button.innerText;
    const wordArray = word.split("");

    if (wordArray.includes(guess)) {
        for (let i = 0; i < wordArray.length; i++) {
            if (wordArray[i] === guess) {
                revealWord[i] = guess;
            }
        }
        button.classList.add("correct");
        message.innerText = `Letter ${guess} is in the word, good guess!`;
        message.style.color = "#008000";
    } else {
        button.classList.add("incorrect");
        message.innerText = `Sorry, the word does not contain the letter ${guess}. Try again!`;
        message.style.color = "#ff0000";
        remainingGuesses--;
    }
    button.disabled = true;
    wordInProgress.innerText = revealWord.join("");
    updateGuessesRemaining();
    checkIfWon();
};


//Update Guesses & Check loss
const updateGuessesRemaining = () => {
    if (remainingGuesses === 0) {
        message.innerHTML = `Game over! The word was <span class="highlight">${word}</span>.`;

        // Hide the word in progress ONLY here
        wordInProgress.classList.add("hide");

        blocker();
        startOver();
    } else {
        remainingGuessesSpan.innerText = `${remainingGuesses} ${remainingGuesses === 1 ? "guess" : "guesses"}`;
    }
};

// Check win
const checkIfWon = () => {
    if (word === revealWord.join("")) {
        message.classList.add("win");
        message.innerHTML = `<p class="highlight">You guessed the correct word! Congrats!</p>`;
        wordInProgress.classList.add("revealed");

        blocker();
        startOver();
    }
};

//Disable all buttons
const blocker = () => {
    document.querySelectorAll(".letters").forEach(btn => btn.disabled = true);
};

//Show play again
const startOver = () => {
    remainingGuessesElement.classList.add("hide");
    playAgainButton.classList.remove("hide");
    playAgainButton.classList.add("show"); // trigger animation
};

//Play again 
playAgainButton.addEventListener("click", () => {
    playAgainButton.classList.add("hide");
    remainingGuessesElement.classList.remove("hide");
    getWord();
});

//Start game 
getWord();