let currentPlayer = "X";
let boardState = ["", "", "", "", "", "", "", "", ""];
let active = true;

function makeMove(cell, index) {
    if (boardState[index] === "" && active) {
        boardState[index] = currentPlayer;
        cell.innerText = currentPlayer;
        
        checkWin();
        
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        if(active) document.getElementById("status").innerText = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWin() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6] 
    ];

    for (let pattern of winPatterns) {
        const [a, b, c] = pattern;
        if (boardState[a] && boardState[a] === boardState[b] && boardState[a] === boardState[c]) {
            document.getElementById("status").innerText = `Player ${boardState[a]} Wins!`;
            active = false;
            return;
        }
    }

    if (!boardState.includes("")) {
        document.getElementById("status").innerText = "It's a Draw!";
        active = false;
    }
}