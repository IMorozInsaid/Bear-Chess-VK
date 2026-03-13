self.onmessage = e => {
    const {botColor, board, castlingL, castlingR, enPassant} = e.data;
    // Установите Board, castlingL, etc. из сообщения
    Board = board;
    // castlingL = ... и т.д.
    const possibleMoves = getAllPossibleMoves(botColor);
    possibleMoves.sort((a, b) => moveScore(b.from, b.to) - moveScore(a.from, a.to));
    let bestEval = -Infinity;
    let bestMove = null;
    for (let m of possibleMoves) {
        if (stopThinking) break;
        const backup = saveState();
        const promoTo = isPromotionMove(m.from, m.to) ? 'Q' : null;
        simulateMove(m.from, m.to, promoTo);
        const evalScore = minimax(2, false, botColor);
        loadState(backup);
        if (evalScore > bestEval) {
            bestEval = evalScore;
            bestMove = {from: m.from, to: m.to};
        }
    }
    self.postMessage(bestMove);
};