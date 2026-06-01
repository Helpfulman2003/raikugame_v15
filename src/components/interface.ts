interface boardState {
    board: Array<string>,
    pos: number,
    row: number,
    key: string,
    correctWord: string,
}

export interface rootState {
    board: boardState
}