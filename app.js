let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');

const userScorePara = document.querySelector('#user-score');
const computerScorePara = document.querySelector('#computer-score');

const genCompChoice = () => {
    const options = ['Rock', 'Paper', 'Scissors'];
    const mathIdx = Math.floor(Math.random() * 3);
    return options[mathIdx];
}

const drawGame = () => {
    console.log("It's a draw!");
    msg.innerText = "It's a Draw!, Play Again";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        computerScorePara.innerText = computerScore;
        console.log("You Lose, Computer Wins!");
        msg.innerText = `You Lose, Computer Wins! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userChoice) => {

    const compChoice = genCompChoice();

    if(userChoice === compChoice) {
        drawGame();
        return;
    }

    let userWin = true;

    if(userChoice === 'Rock') {
        userWin = compChoice === 'Paper' ? false : true;
    }
    else if(userChoice === 'Paper') {
        userWin = compChoice === 'Scissors' ? false : true;
    }
    else if(userChoice === 'Scissors') {
        userWin = compChoice === 'Rock' ? false : true;
    }

    showWinner(userWin, userChoice, compChoice);
}

choices.forEach(choice => {
    console.log(choice);
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute('id');
        playGame(userChoice);
    });
});    