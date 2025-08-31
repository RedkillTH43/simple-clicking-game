document.addEventListener("DOMContentLoaded", () => {
    game = new UserInterface();
    game.run();
})

class Tile {
    constructor(state) {
        this.gameState = state;
        this.position = {'x': generateRandomNumber(0, this.gameState.canvas.clientWidth - 90), 'y':generateRandomNumber(0, this.gameState.canvas.clientHeight - 90)};
        console.log(this.position.x, this.position.y);
        this.width = 90;
        this.height = 90;
        this.color = "gray";
        this.context = this.gameState.context;
    }

    render = () => {
        this.context.fillStyle = this.color;
        this.context.fillRect(this.position.x, this.position.y, this.width, this.height);
    }
}

class GameState {
    constructor() {
        this.score = 0;
        this.canvas = document.getElementById("game-area");
        this.context = this.canvas.getContext("2d");
        this.tiles = [new Tile(this)];
    }

    update(addScore) {
        score += addScore;
    }
}

class UserInterface {
    constructor() {
        this.gameState = new GameState();
        this.addScore = 0;
        //this.interval = setInterval(this.run, 1000);
    }

    processInput() {
        // BUG: Mouse click and rectangle positions doesn't match
        let self = this;
        this.gameState.canvas.addEventListener("mousedown", function (event) {
            if ((self.gameState.tiles[0].position.x >= event.pageX && self.gameState.tiles[0].position.x + 90 <= event.pageX) && (self.gameState.tiles[0].position.y >= event.pageY && self.gameState.tiles[0].position.y + 90 <= event.pageY)) {
                self.addScore = 1;
                console.log("you hit me!");
            }
            else {
                console.log(self.gameState.tiles[0].position, event.pageX, event.pageY);
                console.log("you missed!");
            }
        })
    }

    update() {
        this.gameState.update(this.addScore);
    }

    render() {
        this.gameState.context.clearRect(0, 0, this.gameState.canvas.clientWidth, this.gameState.canvas.clientHeight);
        this.canvas = document.getElementById("game-area");
        this.context = this.canvas.getContext("2d");
        this.gameState.tiles[0].render();
    }

    run = () => {
        this.processInput();
        this.render();
    }
}

function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}