// CSS IMPORTS
import '../App.css'
import { styles } from '../Styles';

// REACT IMPORTS
import { useState, useEffect, useRef, useCallback } from 'react';
import { SmallBoard } from './SmallBoard';
import confetti from 'canvas-confetti';



export function BigBoard() {
    // ============ CONSTANTS ============= //
    const color = '#007aff';
    // ============= STATES ============= //
    const [activeBoard, setActiveBoard] = useState(null);
    const [winners, setWinners] = useState(Array(9).fill(null));
    const [turn, setTurn] = useState('X');
    const [winningLine, setWinningLine] = useState(null);
    const [overallResult, setOverallResult] = useState(null);

    function resetGame() {
        setWinners(Array(9).fill(null));
        setTurn('X');
        setActiveBoard(null);
        setWinningLine(null);
        setOverallResult(null);
    }

    // ============= FUNCTIONS ============= //
    function handleFinish (winner, index) {
        const updated = [...winners];
        updated[index] = winner;
        setWinners(updated);
        setActiveBoard(null);
        setTurn(turn === 'X' ? 'O' : 'X');
    }
    const checkWinner = useCallback(() => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let idx = 0; idx < lines.length; idx++) {
            const [a, b, c] = lines[idx];
            // only consider X or O as valid winners for the big-board
            if ((winners[a] === 'X' || winners[a] === 'O') && winners[a] === winners[b] && winners[a] === winners[c]) {
                return { winner: winners[a], indices: [a, b, c], lineIndex: idx };
            }
        }
        return null;
    }, [winners]);

    const finalFiredRef = useRef(false);
    useEffect(() => {
        const res = checkWinner();
        if (res) {
            setWinningLine({ indices: res.indices, lineIndex: res.lineIndex });
            setOverallResult(res.winner);
            if (!finalFiredRef.current) {
                finalFiredRef.current = true;
                final();
            }
        } else {
            setWinningLine(null);
            // if all small-boards finished but no big winner => overall draw
            const allDone = winners.every(v => v !== null);
            if (allDone) {
                setOverallResult('D');
            } else {
                setOverallResult(null);
            }
            finalFiredRef.current = false;
        }
    }, [checkWinner, winners]);

    if(activeBoard !== null) {
        return <SmallBoard index={activeBoard} onFinish={handleFinish} howsTurn={turn}/>
    }

    

    function final() {
        const count = 200,
        defaults = {
            origin: { y: 0.7 },
        };

        function fire(particleRatio, opts) {
            confetti(
                Object.assign({}, defaults, opts, {
                    particleCount: Math.floor(count * particleRatio),
                })
            );
        }
        fire(0.25, {spread: 26, startVelocity: 55});
        fire(0.2, {spread: 60});
        fire(0.35, {spread: 100, decay: 0.91, scalar: 0.8});
        fire(0.1, {spread: 120,startVelocity: 25, decay: 0.92, scalar: 1.2});
        fire(0.1, {spread: 120, startVelocity: 45});
    }

    // do not call final() during render; final is triggered from useEffect when a winner is detected
    
    return (
        <div className="container">
            <div style={styles.container}>
                <div style={styles.board}>
                    <div style={{ ...styles.line, ...styles.vertical, backgroundColor: '#09f', left: "33.3%" }}></div>
                    <div style={{ ...styles.line, ...styles.vertical, backgroundColor: '#09f', left: "66.6%" }}></div>
                    <div style={{ ...styles.line, ...styles.horizontal, backgroundColor: '#09f', top: "33.3%" }}></div>
                    <div style={{ ...styles.line, ...styles.horizontal, backgroundColor: '#09f', top: "66.6%" }}></div>
                    
                    <div style={styles.boxContainer}>
                        {Array(9).fill(1).map((_, index) => (
                            <div key={index} style={{...styles.box, color: '#09f', position: 'relative'}}>
                                <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', 
                                justifyContent: 'center', cursor: (!winners[index] || winners[index] === 'D') ? 'pointer' : 'default'}}
                                    onClick={ _ => {
                                        // allow opening an unfinished board or replaying a drawn board
                                        if (!winners[index] || winners[index] === 'D') {
                                            // if it was a draw, start replay fresh
                                            setActiveBoard(index);
                                        }
                                    }}>
                                    {winners[index] === 'D' ? '—' : (winners[index] || '')}
                                </div>
                            </div>
                        ))}
                    </div>
                    {winningLine && (
                        (() => {
                            // compute center percent positions for each small-board cell (3x3 grid)
                            const boardCenter = (i) => {
                                const row = Math.floor(i / 3);
                                const col = i % 3;
                                const x = (col + 0.5) / 3 * 100; // percent
                                const y = (row + 0.5) / 3 * 100; // percent
                                return { x, y };
                            };

                            const a = boardCenter(winningLine.indices[0]);
                            const c = boardCenter(winningLine.indices[2]);

                            return (
                                <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', top: 0, left: 0, 
                                width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10}}>
                                    <line x1={`${a.x}`} y1={`${a.y}`} x2={`${c.x}`} y2={`${c.y}`} stroke={color} 
                                    strokeWidth="1" strokeLinecap="round" />
                                </svg>
                            )
                        })()
                    )}
                </div>
                    {/* overall result overlay */}
                    {overallResult && (
                        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', 
                        justifyContent: 'center', zIndex: 60, pointerEvents: 'none'}}>
                            <div style={{background: 'rgba(0,0,0,0.7)', color: color, padding: '20px 28px', textAlign: 'center', 
                                pointerEvents: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', 
                                justifyContent: 'center', width: '100%', height: '100%' }}>
                                <div style={{fontSize: 28, fontWeight: 'bold', marginBottom: 8}}>
                                    {overallResult === 'D' ? 'Draw' : `${overallResult} wins!`}
                                </div>
                                <div style={{display: 'flex', gap: 8, justifyContent: 'center'}}>
                                    <button onClick={resetGame} style={{padding: '8px 12px', borderRadius: 6, cursor: 'pointer', 
                                        backgroundColor: color, border: 'none'}}>Play Again</button>
                                </div>
                            </div>
                        </div>
                    )}
            </div>
        </div>
    )
}
