import { useState, useEffect, useReducer } from "react";
import "components/comstyles/puzzle.css"; // Ensure you link the proper CSS file
import { XY } from "model/Storage"; // Assuming XY is a model for storing coordinates

export default function Puzzle() {
    // Initial game grid state
    const [thegrid, setGrid] = useState(
        Array(3).fill(Array(3).fill(false)) // Customize grid dimensions if needed
    );

    // Generate a random number in a range
    const getRoundedRand = (digit, start = 0) =>
        Math.floor(Math.random() * digit) + start;

    // Generate random cells
    const GenerateRandomCells = (xLength, yLength) => {
        const cellLength = getRoundedRand(2, 4); // Customize the number of random cells
        const cellsPlaceHolder = [];

        // Generate the starting position
        const startingPosition = new XY(
            getRoundedRand(xLength),
            getRoundedRand(yLength)
        );
        cellsPlaceHolder.push(startingPosition);

        const getValidNeighbor = (currentX, currentY) => {
            const directions = [
                [0, 1],   // Right
                [0, -1],  // Left
                [1, 0],   // Down
                [-1, 0],  // Up
            ];

            while (true) {
                // Pick a random direction
                const [dx, dy] = directions[Math.floor(Math.random() * directions.length)];
                const newX = currentX + dx;
                const newY = currentY + dy;

                // Check if the new position is valid and not already in the sequence
                if (
                    newX >= 0 && newX < xLength &&
                    newY >= 0 && newY < yLength &&
                    !cellsPlaceHolder.some(({ x, y }) => x === newX && y === newY)
                ) {
                    return new XY(newX, newY);
                }
            }
        };

        // Generate the remaining cells
        while (cellsPlaceHolder.length < cellLength) {
            const { x: currentX, y: currentY } = cellsPlaceHolder[cellsPlaceHolder.length - 1];
            const nextPosition = getValidNeighbor(currentX, currentY);
            cellsPlaceHolder.push(nextPosition);
        }

        console.log('Generated Random Cells: ', cellsPlaceHolder);
        return cellsPlaceHolder;
    };
 
    
    // curent phase of the game.
    const [currentPhase, updatePhase] = useReducer(
        (prev) => (prev + 1) % 3,
        0
    );

    // Random cells to be guessed
    const [randomCells, setRandomCells] = useState(
        null
    );
    useEffect(() => {
        
        if(currentPhase == 0) { 
            setRandomCells(
                GenerateRandomCells(thegrid.length, thegrid.length)
            ); 
            console.log('From Side Effect.');
        }
    }, [currentPhase]);

    // Current phase of the game


    // User guesses
    const [userGuesses, setUserGuesses] = useState([]);

    // Number of correct guesses
    const [correctGuesses, setCorrectGuesses] = useState(0);

    // number of available gusses 
    const [availGuesses, setAvailGusses] = useState(undefined);
    useEffect(() => {
        if(randomCells && currentPhase === 0) {
            setAvailGusses(randomCells.length);
            //console.log('Available Gusses: ', randomCells.length);
        }
            
    }, [randomCells, currentPhase]);

    // index of guess
    let [guessIndex, setGuessIndex] = useState(undefined);
    useEffect(() => {
        if(currentPhase == 0) {
            setGuessIndex(0);
        }
    }, [currentPhase]);


    // Restart the game
    const restartGame = () => {
        setRandomCells(); // Generate new random cells
        setUserGuesses([]); // Clear user guesses
        setCorrectGuesses(0); // Reset correct guesses
        updatePhase(0); // Reset to phase 0
        setGrid(Array(3).fill(Array(3).fill(false))); // Reset grid
    };

    return (
        <div className="puzzleWrapper">
            <h2>Take a guess on the grid~</h2>
            <TheGrid 
                phase={currentPhase}
                changePhase={updatePhase}

                thegrid={thegrid}
                updateGrid={setGrid}

                randomCells={randomCells}
                setRandomCells={setRandomCells}

                userGuesses={userGuesses}
                setCorrectGuesses={setCorrectGuesses}

                availGuesses={availGuesses}
                setAvailGusses={setAvailGusses}

                guessIndex={guessIndex}
                setGuessIndex={setGuessIndex}
            />
            {currentPhase === 2 && (
                <div className="popup">
                    <h3>Game Over!</h3>
                    <p>You guessed {correctGuesses} out of {randomCells.length} cells correctly.</p>
                    <button onClick={restartGame}>Restart</button>
                </div>
            )}
        </div>
    );
}

const TheGrid = ({ 
    phase, 
    changePhase, 

    thegrid, 
    updateGrid, 

    randomCells, 
    setRandomCells,
    
    availGuesses,
    setAvailGusses,

    guessIndex,
    setGuessIndex
}) => {
    // Animation speed (customizable)
    const animationSpeed = 1000; // 1 second per cell

    const animateCells = () => {
        let currentCellIndex = 0;

        const animationInterval = setInterval(() => {
            if (currentCellIndex >= randomCells.length) {
                clearInterval(animationInterval);
                changePhase(); // Move to Phase 1
                return;
            }

            const { x: currentX, y: currentY } = randomCells[currentCellIndex];

            updateGrid(prev => prev.map(
                (row, rowId) => row.map(
                    (cell, colId) => currentX === rowId && currentY === colId
                )
            ));

            currentCellIndex++;
        }, animationSpeed);
    };

    const handleCellClick = (rowId, colId) => {
        const isOverLimit = availGuesses == 0;
        if(isOverLimit) return;

        /*     
        availGuesses,
        setAvailGusses,

        guessIndex,
        setGuessIndex 

        const checkSequence = () => {
            const currentRandCell = randomCells[0];
            setRandomCells(
                pre => 
                    JSON.parse(
                        JSON.stringify(pre)
                    ).splice(0, 1)
            );
            return (currentRandCell.x == rowId && currentRandCell.y == colId); 

        }

        if(randomCells) checkSequence(); */
    

        setAvailGusses(pre => pre - 1);
        setGuessIndex(pre => pre + 1);

        console.log('');
        console.log('Avilable Gusses: ', availGuesses - 1);
        console.log('Guess Index: ', guessIndex);
        console.log('clicked at: ', `x:${rowId},y:${colId}`);
        console.log('Rand Cells: ', randomCells);
        // console.log('The Random Cells: ', randomCells);
        
    };

    useEffect(() => {
        if (randomCells && randomCells.length > 0) {
            // Start animation only when randomCells is ready
            if(phase === 0) {
                animateCells();
            }
             
        }

        return () => {
            // Reset grid on cleanup
            updateGrid(prev => prev.map(row => row.map(() => false)));
        };


    }, [randomCells, phase]);

    const getCallBack = (x, y, cell) => {
        if(cell) {
            return () => console.log('Already Clicked~');
        }

        updateGrid(prev => {
            let copy = JSON.parse(JSON.stringify(prev));
            copy[x][y] = true;
            return copy;
        });

        return () => handleCellClick(x, y);
        
    }
    

    return (
        <table className="theGrid">
            <tbody>
                {thegrid.map((row, rowId) => (
                    <tr key={rowId}>
                        {row.map((cell, colId) => (
                            <td
                                key={`${rowId}${colId}`}
                                className={
                                    `puzzleCell ${cell === "correct" ? "correct" : ""} 
                                    ${cell === "incorrect" ? "incorrect" : ""} 
                                    ${cell && typeof cell === "boolean" ? "chosen" : ""}`
                                }
                                onClick={
                                    phase === 1 
                                    && 
                                    getCallBack(rowId, colId, cell)
                                }
                            >
                                {`x:${rowId}y:${colId}`}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
