let temperature = 1
let paused = false;
let solve_method = "metropolis"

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
init_random(grid)


// Set values
const temp_slider = document.getElementById("temperature_slider")
const temp_value = document.getElementById("temperature_value")

const pause_button = document.getElementById("pause_button")
const solve_method_form = document.getElementById("solve_method")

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

solve_method_form.addEventListener('change', (event) => {
    solve_method = event.target.value;
});

function init_random(grid) {
    for (let row = 0; row < grid.size; row++) {
        for (let col = 0; col < grid.size; col++) {
            const value = Math.random() < 0.5 ? -1 : 1
            grid.set(row, col, value)
        }
    }
}

function simulate_metropolis(grid, temperature) { }

function simulate_wolff(grid, temperature) {
    const row = Math.floor(Math.random() * grid.size);
    const col = Math.floor(Math.random() * grid.size);


    function neighbours(grid_size, row, col) {
        const left = { row: row, col: (col - 1 + grid_size) % grid_size }
        const right = { row: row, col: (col + 1) % grid_size }
        const up = { row: (row - 1 + grid_size) % grid_size, col: col }
        const down = { row: (row + 1) % grid_size, col: col }

        return [up, down, left, right]
    }

    function wolff_step(grid, seed_row, seed_col, temperature, J) {
        const p_add = 1 - Math.exp(-2 * J / temperature);
        const cluster_spin = grid.get(seed_row, seed_col)

        grid.set(seed_row, seed_col, -cluster_spin)
        const to_visit = [{ row: seed_row, col: seed_col }]

        while (to_visit.length > 0) {
            const { row, col } = to_visit.pop()

            for (const p of neighbours(grid.size, row, col)) {
                const spin = grid.get(p.row, p.col)
                if (spin === cluster_spin && Math.random() < p_add) {
                    grid.set(p.row, p.col, -cluster_spin);
                    to_visit.push(p);
                }
            }

        }
    }
    wolff_step(grid, row, col, temperature, 1)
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

    if (solve_method === "metropolis") {
        simulate_metropolis(grid, temperature)
    } else {
        simulate_wolff(grid, temperature)
    }

    draw(grid)

    requestAnimationFrame(mainLoop);
}

// Start the main loop
requestAnimationFrame(mainLoop);




