const canvas = document.getElementById('game-board');
const ctx = canvas.getContext('2d');

const COLS = 10;
const ROWS = 20;
const BLOCK_SIZE = 30;
ctx.scale(BLOCK_SIZE, BLOCK_SIZE);

const canvasNext = document.getElementById('next-piece');
const ctxNext = canvasNext.getContext('2d');
ctxNext.scale(BLOCK_SIZE, BLOCK_SIZE);

let board = new Board(ctx);
let game = new Game(board);

function render() {
    ctx.clearRect(0, 0, COLS, ROWS);
    board.draw();
    if (game.piece) {
        game.piece.draw();
    }

    ctxNext.clearRect(0, 0, 4, 4);
    if (game.nextPiece) {
        let oldX = game.nextPiece.x;
        let oldY = game.nextPiece.y;
        let oldCtx = game.nextPiece.ctx;
        game.nextPiece.ctx = ctxNext;
        game.nextPiece.x = 0;
        game.nextPiece.y = 0;
        game.nextPiece.draw();
        game.nextPiece.x = oldX;
        game.nextPiece.y = oldY;
        game.nextPiece.ctx = oldCtx;
    }
}

let requestId;
let time = { start: 0, elapsed: 0, level: 1000 };

function animate(now = 0) {
    time.elapsed = now - time.start;
    if (time.elapsed > time.level) {
        time.start = now;
        if (game.piece) {
            let p = { ...game.piece, x: game.piece.x, y: game.piece.y + 1 };
            if (board.valid(p)) {
                game.piece.move(p);
            } else {
                board.freeze(game.piece);
                Sound.freeze();
                
                let cleared = board.clearLines();
                if (cleared > 0) {
                    Sound.clear();
                    const lineScores = [0, 100, 300, 500, 800];
                    game.score += lineScores[cleared] * game.level;
                    game.lines += cleared;
                    document.getElementById('score').innerText = game.score;
                    document.getElementById('lines').innerText = game.lines;
                }
                
                game.piece = game.nextPiece;
                game.piece.ctx = board.ctx;
                game.piece.x = 3;
                game.piece.y = 0;
                game.nextPiece = new Piece(null);
                
                if (game.lines > 0 && game.lines % 10 === 0) {
                    game.level++;
                    time.level = Math.max(100, 1000 - (game.level * 100));
                    document.getElementById('level').innerText = game.level;
                }
                
                if (!board.valid(game.piece)) {
                    cancelAnimationFrame(requestId);
                    Sound.gameover();
                    alert("Game Over! Score: " + game.score);
                    return;
                }
            }
        }
    }
    
    render();
    requestId = requestAnimationFrame(animate);
}

document.addEventListener('keydown', event => {
    if (!game.piece) return;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)) {
        event.preventDefault();
    }

    let p = { ...game.piece, x: game.piece.x, y: game.piece.y, shape: game.piece.shape };

    if (event.code === 'ArrowLeft') {
        p.x -= 1;
        if (board.valid(p)) { game.piece.move(p); Sound.move(); }
    } else if (event.code === 'ArrowRight') {
        p.x += 1;
        if (board.valid(p)) { game.piece.move(p); Sound.move(); }
    } else if (event.code === 'ArrowDown') {
        p.y += 1;
        if (board.valid(p)) { game.piece.move(p); Sound.move(); }
    } else if (event.code === 'ArrowUp') {
        p.shape = game.piece.getRotatedShape();
        if (board.valid(p)) { game.piece.shape = p.shape; Sound.rotate(); }
    }
});

document.getElementById('start-btn').addEventListener('click', () => {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    
    if (requestId) {
        cancelAnimationFrame(requestId);
    }
    game.start();
    time.start = performance.now();
    animate();
});

const helpBtn = document.getElementById('help-btn');
const helpModal = document.getElementById('help-modal');
const closeBtn = document.querySelector('.close-btn');

helpBtn.addEventListener('click', () => {
    helpModal.classList.remove('hidden');
});

closeBtn.addEventListener('click', () => {
    helpModal.classList.add('hidden');
});

helpModal.addEventListener('click', (e) => {
    if (e.target === helpModal) {
        helpModal.classList.add('hidden');
    }
});
