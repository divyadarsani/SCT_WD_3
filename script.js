// game state variables
var board = ["", "", "", "", "", "", "", "", ""];
var currentPlayer = "X";
var gameOver = false;
var gameMode = "pvp"; // pvp or pvc

var scoreX = 0;
var scoreO = 0;
var scoreDraw = 0;

// all possible winning combinations
var winCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function startGame(mode) {
    gameMode = mode;
    document.getElementById("modeSelection").style.display = "none";
    document.getElementById("gameArea").style.display = "block";

    // update label if playing vs computer
    if (mode == "pvc") {
        document.querySelector(".scores .score-box:last-child p").textContent = "Computer";
    }

    resetBoard();
}

function handleClick(index) {
    // dont do anything if cell is taken or game ended
    if (board[index] != "" || gameOver) {
        return;
    }

    makeMove(index, currentPlayer);

    // check result after player move
    var result = checkWinner();
    if (result) {
        handleResult(result);
        return;
    }

    // if vs computer, let computer play
    if (gameMode == "pvc" && !gameOver) {
        setTimeout(function() {
            computerMove();
        }, 400);
    }
}

function makeMove(index, player) {
    board[index] = player;
    var cells = document.querySelectorAll(".cell");
    cells[index].textContent = player;
    cells[index].classList.add(player.toLowerCase());

    // switch player
    if (player == "X") {
        currentPlayer = "O";
        document.getElementById("statusText").textContent = "Player O's turn";
    } else {
        currentPlayer = "X";
        document.getElementById("statusText").textContent = "Player X's turn";
    }
}

// simple computer move - picks random empty cell
function computerMove() {
    var emptyCells = [];
    for (var i = 0; i < board.length; i++) {
        if (board[i] == "") {
            emptyCells.push(i);
        }
    }

    if (emptyCells.length == 0) return;

    // pick a random empty cell
    var randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex, "O");

    var result = checkWinner();
    if (result) {
        handleResult(result);
    }
}

function checkWinner() {
    // check all win combinations
    for (var i = 0; i < winCombos.length; i++) {
        var a = winCombos[i][0];
        var b = winCombos[i][1];
        var c = winCombos[i][2];

        if (board[a] != "" && board[a] == board[b] && board[b] == board[c]) {
            return { winner: board[a], combo: winCombos[i] };
        }
    }

    // check draw - all cells filled
    var isDraw = true;
    for (var j = 0; j < board.length; j++) {
        if (board[j] == "") {
            isDraw = false;
            break;
        }
    }

    if (isDraw) {
        return { winner: "draw" };
    }

    return null;
}

function handleResult(result) {
    gameOver = true;
    var cells = document.querySelectorAll(".cell");

    if (result.winner == "draw") {
        document.getElementById("statusText").textContent = "It's a Draw!";
        scoreDraw++;
        document.getElementById("scoreDraw").textContent = scoreDraw;
    } else {
        // highlight winning cells
        for (var i = 0; i < result.combo.length; i++) {
            cells[result.combo[i]].classList.add("winner");
        }

        if (result.winner == "X") {
            document.getElementById("statusText").textContent = "Player X Wins!";
            scoreX++;
            document.getElementById("scoreX").textContent = scoreX;
        } else {
            if (gameMode == "pvc") {
                document.getElementById("statusText").textContent = "Computer Wins!";
            } else {
                document.getElementById("statusText").textContent = "Player O Wins!";
            }
            scoreO++;
            document.getElementById("scoreO").textContent = scoreO;
        }
    }
}

function resetBoard() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    // clear all cells
    var cells = document.querySelectorAll(".cell");
    for (var i = 0; i < cells.length; i++) {
        cells[i].textContent = "";
        cells[i].className = "cell";
    }

    document.getElementById("statusText").textContent = "Player X's turn";
}

function backToMenu() {
    // reset scores too
    scoreX = 0;
    scoreO = 0;
    scoreDraw = 0;
    document.getElementById("scoreX").textContent = 0;
    document.getElementById("scoreO").textContent = 0;
    document.getElementById("scoreDraw").textContent = 0;

    document.getElementById("gameArea").style.display = "none";
    document.getElementById("modeSelection").style.display = "block";

    // reset label back
    document.querySelector(".scores .score-box:last-child p").textContent = "Player O";

    resetBoard();
}