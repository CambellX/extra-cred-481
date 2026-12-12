let buttonsDiv = document.querySelector(".buttons")

let responseDiv = document.querySelector(".response")

let humanImg = document.getElementById("human_img")

let computerImg = document.getElementById("computer_img")

let availableButtons = ["Rock", "Paper", "Scissors"] 

// if theres a saved game state, then load it. Otherwise its empty
let gameState = localStorage.getItem("state") ? 
    JSON.parse(localStorage.getItem("state")) : {"Human": 0, "Computer": 0}

//make all the rock paper scissors buttons
function initializeButtons() {
    availableButtons.forEach(buttonText => {
        let button = document.createElement("button")
        button.textContent = buttonText
        button.addEventListener("click", (e) => {
            e.preventDefault()
            makeGuess(buttonText)
            updateScore()
        })
        buttonsDiv.appendChild(button)
    })
}

function getComputerGuess() {
    return availableButtons[Math.floor(Math.random() * availableButtons.length)]
}

// get the user guess and then randomly generate a computer guess.
// update the corresponding winner
function makeGuess(humanGuess) {
    let computerGuess = getComputerGuess()

    humanImg.src = `images/${humanGuess.toLowerCase()}.gif`
    humanImg.hidden = false
    computerImg.src = `images/${computerGuess.toLowerCase()}.gif`
    computerImg.hidden = false;

    if (humanGuess === computerGuess) {
        responseDiv.textContent = `It's a tie! No score.`
    }
    else if (humanGuess === "Rock" && computerGuess === "Scissors" ||
        humanGuess === "Paper" && computerGuess === "Rock" ||
        humanGuess === "Scissors" && computerGuess === "Paper") {
        responseDiv.textContent = `You win! ${humanGuess} beats ${computerGuess}.`
        gameState.Human++
    } else {
        responseDiv.textContent = `Computer wins! ${computerGuess} beats ${humanGuess}.`
        gameState.Computer++
    }
    localStorage.setItem("state", JSON.stringify(gameState))
}

function updateScore() {
    let score = JSON.parse(localStorage.getItem("state"))
    
    const isValidScore = score && Number.isInteger(score.Computer) && Number.isInteger(score.Human) && !(score.Human > 11) && !(score.Human < 0) && !(score.Computer > 11) && !(score.Computer < 0)

    if (!isValidScore) {
        score = {"Human": 0, "Computer": 0}
        gameState = score
        localStorage.setItem("state", JSON.stringify(score))
    }

    document.getElementById("human_score").textContent = `Human: ${score.Human}`
    document.getElementById("computer_score").textContent = `Computer: ${score.Computer}`

    if (score.Human === 11 || score.Computer === 11) {
        win(score)
    }
}

function win(score) {
    for (const button of document.querySelectorAll(".buttons button")) {
        button.remove()
    }

    if (score.Human === 11) {
        responseDiv.innerHTML = '<h1>Human wins!</h1>'
    }
    else {
        responseDiv.innerHTML = '<h1> Computer wins! </h1>'
    }

    localStorage.removeItem("state")

}
updateScore()
initializeButtons()