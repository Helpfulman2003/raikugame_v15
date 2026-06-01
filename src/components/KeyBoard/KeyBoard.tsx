import React, { useState } from 'react'
import "./KeyBoard.css"
import Key from '../Key/Key'
import Fireworks from '../Fireworks'
import { useDispatch, useSelector } from 'react-redux'
import { rootState } from '../interface'
import { decPos, incRow, setBoard } from '../redux/boarSlice'
import wordList from "../../words.json"

const KeyBoard: React.FC = () => {
    const [message, setMessage] = useState<string>("")
    const [showFireworks, setShowFireworks] = useState<boolean>(false)
    const position = useSelector((state: rootState) => state.board.pos)
    const board = useSelector((state: rootState) => state.board.board)
    const row = useSelector((state: rootState) => state.board.row)
    const correctWord = useSelector((state: rootState) => state.board.correctWord
    )
    const dispatch = useDispatch()
    const rows: string[] = ["q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m"]
    let allWords: string[] = wordList.words
    let board5Word: string = `${board[position - 5]}${board[position - 4]}${board[position - 3]}${board[position - 2]}${board[position - 1]}`.toLowerCase()

    const clickBack = () => {
        if (Math.floor((position - 1) / 5) < row) return;
        const newBoard = [...board];
        newBoard[position - 1] = "";
        dispatch(setBoard(newBoard));
        dispatch(decPos());
    }
    const clickEnter = () => {
        if (allWords.includes(board5Word)) {
            if (position % 5 === 0 && position !== 0)
                dispatch(incRow())
        } else if (!allWords.includes(board5Word) && position % 5 === 0 && position !== 0) {
            // Do nothing, just ignore the enter press
        }
        if (board5Word === correctWord.toLowerCase()) {
            setMessage("Awesome You guessed it");
            setShowFireworks(true);
        } else if (position === 30) {
            setMessage("The word is: " + correctWord.toUpperCase())
        }
    }
    return (
        <div className="keyboard-container">
            <Fireworks active={showFireworks} />
            {message && <div className="game-over-message">{message}</div>}
            {rows.map((row, idx) => {
                return (
                    <div className="row">
                        {idx === 2 && <span className='letter-row' onClick={clickEnter}>Enter</span>}
                        {
                            row.split(" ").map((letter, idx) => {
                                return (
                                    <div className="letter-row">
                                        <Key letter={letter.toUpperCase()} />
                                        {letter === 'm' && <span onClick={clickBack}>Back</span>}
                                    </div>
                                )
                            })
                        }
                    </div>
                )
            })}
        </div>
    )
}

export default KeyBoard