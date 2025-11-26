let humanScore = 0
let computerScore = 0

function getComputerChoice() {
    // Array Method
    // const randomNumForArr = Math.floor(Math.random() * 4)
    // const optionsArr = ['scissors', 'paper', 'rock']

    // return optionsArr[randomNumForArr]


    // Generate random number between 1 - 3
    const randomNum = Math.floor(Math.random() * 4)
    let choice = ''
    if (randomNum === 1) {
        choice = 'rock'
    }
    else if (randomNum === 2) {
        choice = 'paper'
    }
    else {
        choice = 'scissors'
    }

    return choice
}


function getHumanChoice() {
    let answer = 'rock'
    answer = answer.toLowerCase()
    return answer
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log(computerSelection)

function playRound(humanChoice, computerChoice) {
    console.log(computerChoice + 'hi')
    if (humanChoice === 'scissors' && computerChoice === 'rock') {
        console.log('You lose!')
        computerScore++
    }
    else if (humanChoice === 'rock' && computerChoice === 'paper') {
        console.log('You lose!')
        computerScore++
    }
    else if (humanChoice === 'paper' && computerChoice === 'scissors') {
        console.log('You lose!')
        computerScore++
    }
    else if (humanChoice === 'scissors' && computerChoice === 'paper') {
        console.log('You Win!')
        humanScore++
    }
    else if (humanChoice === 'rock' && computerChoice === 'scissors') {
        console.log('You Win!')
        humanScore++
    }
    else if (humanChoice === 'paper' && computerChoice === 'rock') {
        console.log('You Win!')
        humanScore++
    }
    else {
        console.log('You both tie, no winners!')
    }
}

playRound(humanSelection, computerSelection)
