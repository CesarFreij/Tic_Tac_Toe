// CSS IMPORTS
import { styles } from "../Styles"

// REACT IMPORTS
import { useState, useEffect } from "react";

// INTERNAL IMPORTS
import { BackGround } from "../BackGround";

export function SmallBoard({index, onFinish, howsTurn}) {
    // ============= STATES ============= //
    const [cells, setCells] = useState(Array(9).fill(null));
    const [turn, setTurn] = useState(howsTurn);
    const [winnerLine, setWinnerLine] = useState(null);

    useEffect(() => {
        if (howsTurn) setTurn(howsTurn);
    }, [howsTurn]);

    // ============= FUNCTIONS ============= //
    function handleClick(i) {
        if(cells[i] || winnerLine) return;
        const updated = [...cells];
        updated[i] = turn;
        setCells(updated);
        // determine synchronously if this move finished the board (win or draw)
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        let finished = false;
        for (const [a, b, c] of lines) {
            if (updated[a] && updated[a] === updated[b] && updated[a] === updated[c]) {
                finished = true;
                break;
            }
        }
        if (!finished) {
            const isDraw = updated.every(c => c !== null);
            if (!isDraw) {
                setTurn(turn === 'X' ? 'O' : 'X');
            }
        }
    }

    useEffect(() => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        let found = null;
        for (const [a, b, c] of lines) {
            if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
                found = [a, b, c];
                break;
            }
        }

        if (found) {
            setWinnerLine(found);
            const t = setTimeout(() => onFinish(cells[found[0]], index), 800);
            return () => clearTimeout(t);
        } else {
            // check for draw: no nulls and no winner
            const isDraw = cells.every(c => c !== null);
            if (isDraw) {
                setWinnerLine(null);
                // notify parent that this small board ended in a draw
                const t = setTimeout(() => onFinish('D', index), 800);
                return () => clearTimeout(t);
            }
            setWinnerLine(null);
        }
    }, [cells, index, onFinish]);
    
    // helper to get center position for a given cell index in percent
    const cellCenter = (i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        const x = (col + 0.5) / 3 * 100; // percent
        const y = (row + 0.5) / 3 * 100; // percent
        return { x, y };
    };

    return (
        <>
            <BackGround uvc={index} style={{position: 'absolute', inset: 0, zIndex: 0}}/>
            <div className='pulse' style={styles.container}>
                <div style={styles.text}>{turn} Turns</div>
                <div style={styles.board}>
                    <div style={{ ...styles.line, ...styles.vertical, left: "33.3%" }}></div>
                    <div style={{ ...styles.line, ...styles.vertical, left: "66.6%" }}></div>
                    <div style={{ ...styles.line, ...styles.horizontal, top: "33.3%" }}></div>
                    <div style={{ ...styles.line, ...styles.horizontal, top: "66.6%" }}></div>

                    <div style={styles.boxContainer}>
                        {cells.map((cell, i) => (
                            <div key={i} style={styles.box} onClick={ _ => handleClick(i)}>
                                {cell}
                            </div>
                        ))}
                    </div>

                    {/* SVG overlay to draw winning line between centers */}
                    {winnerLine && (() => {
                        const a = cellCenter(winnerLine[0]);
                        const c = cellCenter(winnerLine[2]);
                        return (
                            <svg viewBox="0 0 100 100" preserveAspectRatio="none" 
                                style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 5}}>
                                <line x1={`${a.x}`} y1={`${a.y}`} x2={`${c.x}`} y2={`${c.y}`} stroke={'#000'} strokeWidth="1" strokeLinecap="round" />
                            </svg>
                        )
                    })()}
                </div>
            </div>
        </>
    )
}