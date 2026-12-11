let temperature = 1
let paused = false;

const SIZE = 256
const valueForNegative = -1
const valueForPositive = 1

class Grid {
    #size
    #data

    constructor(size) {
        this.#size = size
        this.#data = new Int8Array(size * size)
    }

    get(row, col) {
        return this.#data[row * this.#size + col]
    }

    set(row, col, value) {
        this.#data[row * this.#size + col] = value
    }

    get size() { return this.#size }
    get data() { return this.#data }

}
// 2d array with values -1 or 1
let grid = new Grid(SIZE)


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
    for (let row = 0; row < grid.size; row++) {
        for (let col = 0; col < grid.size; col++) {
            const value = Math.random() < 0.5 ? -1 : 1
            grid.set(row, col, value)
        }
    }
}

function draw(grid) {
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    const N = grid.size
    const imageData = ctx.createImageData(N, N);
    const data = imageData.data;

    for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {

            const index = (i * N + j) * 4;

            const color = grid.get(i, j) === valueForPositive ? 0 : 255;

            data[index] = color;     // R
            data[index + 1] = color; // G
            data[index + 2] = color; // B
            data[index + 3] = 255;   // Alpha
        }
    }

    ctx.putImageData(imageData, 0, 0);
}

function mainLoop(timestamp) {
    if (paused) {
        return;
    }

    simulate(grid, temperature)
    draw(grid)

    requestAnimationFrame(mainLoop);
}

// Start the main loop
requestAnimationFrame(mainLoop);




