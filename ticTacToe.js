// Using any of the tools you've worked with so far, create a game of Tic-Tac-Toe.
// ✅ Create a Tic-Tac-Toe game grid using your HTML element of choice.
// ✅ When a cell in the grid is clicked, an X or O should appear in that spot depending on whose turn it is.
// ✅ A heading should say whether it is X's or O's turn and change with each move made.
// ✅ A button should be available to clear the grid and restart the game.
// ✅ When a player has won, or the board is full and the game results in a draw, a Bootstrap alert or similar Bootstrap component should appear across the screen announcing the winner.


// Javascript moves top to bottom, so line up code in order of game play operations

// ALERT
// if player-x wins, alert "Player X wins!" or if player-o wins, alert "player O wins!"
    // alert-id.hide hids the alert until I need to to show up
$(`#alert-winner`).hide()
// if gameboard is full and there is a draw, alert "It's a DRAW! Game Over!"
$(`#alert-draw`).hide()


// create gameboard grid cell indeces using template literals to target the unique cell ids
let cell0 = $(`#cell0`)
let cell1 = $(`#cell1`)
let cell2 = $(`#cell2`)
let cell3 = $(`#cell3`)
let cell4 = $(`#cell4`)
let cell5 = $(`#cell5`)
let cell6 = $(`#cell6`)
let cell7 = $(`#cell7`)
let cell8 = $(`#cell8`)

// create variables for each player to beable to target when it is each players turn and what happens and so the click corresponds to an x or an o
let playerX = "✖️"
let playerO = "⭕"

// Start with turn 0 because there are no turns at the beginning of the game. winner at 5 turns or more and can't have more than 9 turns (5 is min turns to win, 9 is max turns to win)
let turn = 0

//need to know if a player has won to move on to the next round or not
let winner = false

// Keep track of current player - blank string because it will change between turns
let currentPlayer = ''

// Tell the game when to stop so clicks can't keep being made
const endGame = () => { //turn the variable endGame into a function that tells the console that the game is over
    console.log('GAME OVER') 
    //template literal to create a function that prevents the cells from being clicked when the game is over
    $('.cell').css('pointer-events', 'none')
    // removes the highlight on the player headings when the game is over
    $('#player-x').removeClass('bg-primary')
    $('#player-o').removeClass('bg-primary')
}

// Array housing other arrays -- line up all the winning combinations of cells across, down, diagonal; an array of winning combos
const winningOutcomes = [
    [cell0, cell1, cell2], [cell3, cell4, cell5], [cell6, cell7, cell8],
    [cell0, cell3, cell6], [cell1, cell4, cell7], [cell2, cell5, cell8],
    [cell0, cell4, cell8], [cell2, cell4, cell6]
]

//a, b and c, are to say cell 1, cell 2, and cell 3 of a winning combo
const checkWinner = (currentPlayer, a, b, c) => {
    // if the text in the cell corresponds to current player clicking cells in a winning combo...
    if(a.text() === currentPlayer && b.text() === currentPlayer && c.text() === currentPlayer){ 
        //... then the variable winner will become true
        winner = true
        // ... and allows the console to dynamically print which player won
        console.log(`${currentPlayer} wins!`)

        // ... when the winning combo is made, change each cell color to highlight
        a.addClass('bg-success')
        b.addClass('bg-success')
        c.addClass('bg-success')

        // ... if the current player that clicked on a winning combo is player x, then player x is shown in the 'currentPlayer' variable placeholders
        if(currentPlayer === '✖️'){
            currentPlayer = 'Player ✖️'
        } else { // otherwise, player o in shown in the 'currentPlayer' variable placeholder
            currentPlayer = 'Player ⭕'
        }

        //and an alert banner shows up displaying the current player who won
        $(`#alert-winner`).text(`${currentPlayer} WINS`)
        $(`#alert-winner`).show()

        // call the endgame function to run after the conditionals are defined
        endGame()
    }
}

const checkOutcome = () => { // turn the variable checkOutcome to a function that checks which player won based on if the current player clicked to make one of the winning Outcome combos
    checkWinner(currentPlayer, ...winningOutcomes[0]) // '...' is spread operator that copies the contents of an array to the function, in this case, the possible winning combos defined in the winningOutcomes variable above
    checkWinner(currentPlayer, ...winningOutcomes[1])
    checkWinner(currentPlayer, ...winningOutcomes[2])
    checkWinner(currentPlayer, ...winningOutcomes[3])
    checkWinner(currentPlayer, ...winningOutcomes[4])
    checkWinner(currentPlayer, ...winningOutcomes[5])
    checkWinner(currentPlayer, ...winningOutcomes[6])
    checkWinner(currentPlayer, ...winningOutcomes[7])
    
    // if it has been 9 turns and no one has won, the game is over...
    if (turn === 9 && winner === false) {
        // then the endGame function is called
        endGame()
        // and the draw alert is shown
        $('#alert-draw').show()
    }
}

// gaming function - keep track of the whole game
const startGame = () => { // create a startGame function that
    // hides the initially shown start alert banner
    $('#alert-start').hide()
    // begins counting turns
    console.log(turn++)
    // places player x as the current player and prints to the console
    currentPlayer = playerX
    console.log(currentPlayer)

    // function to change player heading background color to highlight current player
    $(`#player-x`).addClass("bg-primary")

    // calls the cell class and adds a click event that performs the function to have the text inthe cell correspond to the text associated with each player
    $(`.cell`).on('click', function() {
        $(this).text(currentPlayer)

        // the computer start checking for winners after 4 turns using the previously defined checkOuctomes function
        if(turn > 4) {
            console.log('winner??')
            checkOutcome()
        }

        // if there is no winner,
        if(winner === false) {
            // if it is x turn, the player x heading changes colors to highlight
            if(currentPlayer === playerX) {
                // then when that current player has completed their turn, the next players header is highlighted with a changed color
                currentPlayer = playerO;
                console.log(turn++)
                $(`#player-o`).addClass("bg-primary")
                $(`#player-x`).removeClass("bg-primary")

            } else { // allows the conditions to switc with each turn
                currentPlayer = playerX
                console.log(turn++)
                $(`#player-x`).addClass("bg-primary")
                $(`#player-o`).removeClass("bg-primary")
            }
        }
    })
}

// the startGame function is called and the game is started when the start button is clicked
document.getElementById('startBtn').addEventListener('click', () => startGame())
// function of when restart button clicked, gameboard clears
document.getElementById('restartBtn').addEventListener(`click`, () => document.location.reload(true))