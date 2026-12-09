let temperature = 1
let paused = false;

const SIZE = 256
const valueForNegative = -1
const valueForPositive = 1

// 2d array with values -1 or 1
let grid = makeGrid(SIZE, SIZE)

function makeGrid(width, height) {
    const grid = Array.from(
        { length: height },
        () => new Int8Array(width)
    );
    return grid
}

// Set values
const temp_slider = document.getElementById("temperature_slider")
const temp_value = document.getElementById("temperature_value")

const pause_button = document.getElementById("pause_button")

temp_slider.addEventListener("input", (event) => {
    const value = event.target.value;
    temperature = value;
    temp_value.textContent = value
});

pause_button.addEventListener("click", () => {
    if (paused) {
        paused = false
        pause_button.value = "pause"
        requestAnimationFrame(mainLoop);
    } else {
        paused = true
        pause_button.value = "start"
    }

});

function simulate(grid, temperature) {
    for (const row of grid) {
        for (let i = 0; i < row.length; i++) {
            row[i] = Math.random() < 0.5 ? -1 : 1;
        }
    }
}

function draw(N, grid) {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");
    ctx.fillRect(10, 10, 50, 50)


    for (var i = 0; i < N; i++) {
        for (var j = 0; j < N; j++) {
            if (grid[i][j] == valueForPositive)
                ctx.fillStyle = "black"
            else
                ctx.fillStyle = "white"
            ctx.fillRect(i, j, 1, 1)
        }
    }
}

function mainLoop(timestamp) {
    if (paused) {
        return;
    }

    simulate(grid, temperature)
    draw(SIZE, grid)

    requestAnimationFrame(mainLoop);
}

// Start the main loop
requestAnimationFrame(mainLoop);




