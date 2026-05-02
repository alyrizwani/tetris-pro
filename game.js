class Game {
    constructor(board) {
        this.board = board;
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.piece = null;
    }
    
    start() {
        this.board.grid = this.board.getEmptyBoard();
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        document.getElementById('score').innerText = this.score;
        document.getElementById('lines').innerText = this.lines;
        document.getElementById('level').innerText = this.level;
        
        this.piece = new Piece(this.board.ctx);
        this.nextPiece = new Piece(null);
    }
}
