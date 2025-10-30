const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('.status');
const restartButton = document.querySelector('button');

let isXTurn = true;// true = X turn, false = O turn

const winCombinations = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal
    [2, 4, 6]  // diagonal
];

function handleCellClick(e) {
    const cell = e.target;

    //stop if already clicked
    if (cell.textContent !== '') return;

    //put X or O 
    cell.textContent = isXTurn ? 'X' : 'O';
    cell.style.color = isXTurn ? '#ff0080' : '#00ff99'; //pink for X, green for O

    //switch player
    isXTurn = !isXTurn;

    //update message
    statusText.textContent = `Player ${isXTurn ? 'X' : 'O'}'s turn`;
    checkWin();

    function checkWin() {
        for (const combination of winCombinations) {
            const [a, b, c] = combination;
            const valA = cells[a].textContent;
            const valB = cells[b].textContent;
            const valC = cells[c].textContent;

            //check if all three cells are filled and equal
            if (valA && valA === valB && valA === valC) {
                //someone won!
                statusText.textContent = `Player ${valA} wins!`;
                Highlightwinner([a, b, c]);
                disableboard();
                return;
            }
        }

        //if no empty cells left, it's a draw
        const allfilled = [...cells].every(cell => cell.textContent !== '');
        if (allfilled) {
            statusText.textContent = "It's a draw!";
        }
    }
    function Highlightwinner(indices) {
        indices.forEach(i => {
            cells[i].style.background = 'rgba(0, 255, 0, 0.2)'; //light green background
            cells[i].style.boxShadow = ' 0 0 15px #0ff'; //glow effect
        });
    }

    function disableboard() {
        cells.forEach(cell => cell.removeEventListener('click', handleCellClick));
    }
}

// add the click event to every cell
cells.forEach(cell => cell.addEventListener('click', handleCellClick));

restartButton.addEventListener('click', restartgame);

function restartgame() {
    cells.forEach(cell => {
        cell.textContent = ''; //clear text
        cell.style.background = 'transparent'; //reset background
        cell.style.boxShadow = 'none'; //reset glow
        cell.addEventListener('click', handleCellClick); //re-enable click
    });
    isXTurn = true;
    statusText.textContent = "Player X's turn"; 
}