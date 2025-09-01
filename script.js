document.addEventListener("DOMContentLoaded", () => {
    game = new UserInterface();
    game.run();
})

class Tile {
    constructor(state) {
        this.gameState = state;
        this.width = 90;
        this.height = 90;
        this.position = { 'x': generateRandomNumber(0, this.gameState.canvas.width - this.width, this.gameState.cellSize), 'y': generateRandomNumber(0, this.gameState.canvas.height - this.height, this.gameState.cellSize) };
        this.color = "gray";
        this.context = this.gameState.context;
        this.left = this.gameState.canvas.offsetLeft + this.position.x;
        this.right = this.gameState.canvas.offsetLeft + this.position.x + this.width;
        this.top = this.gameState.canvas.offsetTop + this.position.y;
        this.bottom = this.gameState.canvas.offsetTop + this.position.y + this.height;
    }

    click = (clickPosition) => {
        if ((!clickPosition.x) || (!clickPosition.y) || (clickPosition.x < this.left) || (clickPosition.x > this.right) || (clickPosition.y < this.top) || (clickPosition.y > this.bottom)) {
            return;
        }

        this.color = "green";
    }
}

class GameState {
    constructor() {
        this.worldSize = { 'x': 7, 'y': 5 };
        this.cellSize = 90;
        this.score = 0;
        this.numOfGreenTile = 0;
        this.clicked = false;
        this.canvas = document.createElement("canvas");
        this.canvas.width = this.worldSize.x * this.cellSize;
        this.canvas.height = this.worldSize.y * this.cellSize;
        document.querySelector("main").appendChild(this.canvas);
        this.context = this.canvas.getContext("2d");
        this.tiles = [new Tile(this), new Tile(this), new Tile(this)];
    }

    update(clickPosition) {
        if (this.numOfGreenTile == this.tiles.length) {
            this.tiles = [new Tile(this), new Tile(this), new Tile(this)];
            this.numOfGreenTile = 0;
        }
        if (this.clicked) {
            for (let tile of this.tiles) {
                if (tile.color == "green") {
                    this.numOfGreenTile++;
                }
                tile.click(clickPosition);
            }
            this.clicked = false;
        }
    }
}

class UserInterface {
    constructor() {
        this.gameState = new GameState();
        this.clickPosition = { 'x': null, 'y': null };
    }

    processInput() {
        this.gameState.canvas.addEventListener("mousedown", (e) => {
            this.gameState.clicked = true;
            this.clickPosition.x = e.clientX;
            this.clickPosition.y = e.clientY;
        })
    }

    update() {
        this.gameState.update(this.clickPosition);
    }

    renderTile(tile) {
        this.gameState.context.fillStyle = tile.color;
        this.gameState.context.fillRect(tile.position.x, tile.position.y, tile.width, tile.height);
    }

    render() {
        this.gameState.context.clearRect(0, 0, this.gameState.canvas.clientWidth, this.gameState.canvas.clientHeight);
        for (let tile of this.gameState.tiles) this.renderTile(tile);
    }

    run = () => {
        this.processInput();
        this.update();
        this.render();
        this.interval = setInterval(this.run, 16);
    }
}

function generateRandomNumber(min, max, step) {
    const range = Math.floor((max - min) / step) + 1;
    const randomIndex = Math.floor(Math.random() * range);
    return min + randomIndex * step;
}