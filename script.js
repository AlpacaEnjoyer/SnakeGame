const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [
    { x: 10, y: 10 }
];

let dx = 1;
let dy = 0;

let food = {
    x: 15,
    y: 15
};

function gameLoop() {
    update();
    draw();
}

function update() {
    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };
    } else {
        snake.pop();
    }

    if (
        head.x < 0 ||
        head.x >= tileCount ||
        head.y < 0 ||
        head.y >= tileCount
    ) {
        alert("Game Over");
        location.reload();
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "red";
    ctx.fillRect(
        food.x * gridSize,
        food.y * gridSize,
        gridSize,
        gridSize
    );

    ctx.fillStyle = "green";

    for (const segment of snake) {
        ctx.fillRect(
            segment.x * gridSize,
            segment.y * gridSize,
            gridSize,
            gridSize
        );
    }
}

function changeDirection(newDx, newDy) {
    if (newDx !== 0 && dx === 0) {
        dx = newDx;
        dy = newDy;
    }

    if (newDy !== 0 && dy === 0) {
        dx = newDx;
        dy = newDy;
    }
}

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case "ArrowUp":
            changeDirection(0, -1);
            break;

        case "ArrowDown":
            changeDirection(0, 1);
            break;

        case "ArrowLeft":
            changeDirection(-1, 0);
            break;

        case "ArrowRight":
            changeDirection(1, 0);
            break;
    }
});

document.getElementById("up")
    .addEventListener("click", () => changeDirection(0, -1));

document.getElementById("down")
    .addEventListener("click", () => changeDirection(0, 1));

document.getElementById("left")
    .addEventListener("click", () => changeDirection(-1, 0));

document.getElementById("right")
    .addEventListener("click", () => changeDirection(1, 0));

setInterval(gameLoop, 100);