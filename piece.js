const SHAPES = [
    [[0,0,0,0], [1,1,1,1], [0,0,0,0], [0,0,0,0]],
    [[2,0,0], [2,2,2], [0,0,0]],
    [[0,0,3], [3,3,3], [0,0,0]],
    [[4,4], [4,4]],
    [[0,5,5], [5,5,0], [0,0,0]],
    [[0,6,0], [6,6,6], [0,0,0]],
    [[7,7,0], [0,7,7], [0,0,0]]
];

const COLORS = [
    'none', '#00f2fe', '#4facfe', '#f093fb', '#f5576c', '#43e97b', '#b06ab3', '#ff0844'
];

function drawBlock(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillRect(x, y, 1, 0.1);
    ctx.fillRect(x, y, 0.1, 1);
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(x, y + 0.9, 1, 0.1);
    ctx.fillRect(x + 0.9, y, 0.1, 1);
}

class Piece {
    constructor(ctx) {
        this.ctx = ctx;
        this.spawn();
    }

    spawn() {
        const typeId = Math.floor(Math.random() * 7);
        this.shape = SHAPES[typeId];
        this.color = COLORS[typeId + 1];
        this.x = 3;
        this.y = 0;
    }

    draw() {
        this.shape.forEach((row, y) => {
            row.forEach((value, x) => {
                if (value > 0) {
                    drawBlock(this.ctx, this.x + x, this.y + y, this.color);
                }
            });
        });
    }

    move(p) {
        this.x = p.x;
        this.y = p.y;
    }

    getRotatedShape() {
        let newShape = JSON.parse(JSON.stringify(this.shape));
        for (let y = 0; y < newShape.length; ++y) {
            for (let x = 0; x < y; ++x) {
                [newShape[x][y], newShape[y][x]] = [newShape[y][x], newShape[x][y]];
            }
        }
        newShape.forEach(row => row.reverse());
        return newShape;
    }
}
