class Board {
    constructor(ctx) {
        this.ctx = ctx;
        this.grid = this.getEmptyBoard();
    }
    
    getEmptyBoard() {
        return Array.from(
            {length: 20}, () => Array(10).fill(0)
        );
    }

    draw() {
        this.grid.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    drawBlock(this.ctx, x, y, COLORS[value]);
                } else {
                    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
                    this.ctx.fillRect(x, y, 1, 1);
                    this.ctx.fillStyle = '#050505';
                    this.ctx.fillRect(x + 0.05, y + 0.05, 0.9, 0.9);
                }
            });
        });
    }

    freeze(piece) {
        piece.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    let py = piece.y + y;
                    let px = piece.x + x;
                    if (py >= 0) {
                        this.grid[py][px] = value;
                    }
                }
            });
        });
    }

    clearLines() {
        let lines = 0;
        this.grid.forEach((row, y) => {
            if (row.every(value => value > 0)) {
                lines++;
                this.grid.splice(y, 1);
                this.grid.unshift(Array(10).fill(0));
            }
        });
        return lines;
    }

    valid(p) {
        return p.shape.every((row, dy) => {
            return row.every((value, dx) => {
                let x = p.x + dx;
                let y = p.y + dy;
                return (
                    value === 0 ||
                    (this.isInsideWalls(x) && this.isAboveFloor(y) && this.notOccupied(x, y))
                );
            });
        });
    }

    isInsideWalls(x) {
        return x >= 0 && x < 10;
    }

    isAboveFloor(y) {
        return y <= 19;
    }

    notOccupied(x, y) {
        return this.grid[y] && this.grid[y][x] === 0;
    }
}
