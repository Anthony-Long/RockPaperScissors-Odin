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


console.log(getComputerChoice())