/*
    This is a simple program written to showcase the StackModel module.
    Click to add a rotating 3D car, composed entirely of layered 2D images.
*/

import Theatre from '../src/Theatre.js';
import Texture from '../src/Texture.js';
import StackModel from '../src/StackModel.js';

// Theatre Setup
const canvasElement = document.getElementById("theatre");
const theatre = new Theatre(canvasElement, 200, 200);
const ctx = theatre.ctx;
theatre.origin = "CENTER";
theatre.makeFullScreen();
theatre.shorterDimensionConsistent = true;
theatre.canvas.style.imageRendering = "pixelated"; // prevents pixel blurring
theatre.canvas.style.backgroundColor = "grey";
theatre.redraw = render;

// Stack Models
const jurassic = new StackModel(
    new Texture('./client-examples/media/car.png', 38, -38/2, -87/2), // 38 wide, 87 tall, centered
    42 // layers
);

const offroader = new StackModel(
    new Texture('./client-examples/media/offroader.png', 32, -32/2, -64/2), // 32 wide, 64 tall, centered
    32 // layers
);

// State
const cars = [];
const stackModels = [offroader, jurassic];

theatre.addEventListener("click", addCar);

function addCar(event) {
    let {x, y} = theatre.getEventCoordinates(event);

    x = Math.floor(x);
    y = Math.floor(y);
    const stackModel = stackModels[cars.length % 2];

    cars.push({
        x: x,
        y: y,
        rotation: 0,
        stackModel: stackModel
    });
}

setInterval(() => {
    for (let car of cars) car.rotation++;
}, 10);

// Render
function render(callAnimationFrame = false) {
    ctx.clearRect(-theatre.canvas.width/2, -theatre.canvas.height/2, theatre.canvas.width, theatre.canvas.height);
    for (let car of cars) car.stackModel.draw(car.x, car.y, car.rotation, ctx);
    
    callAnimationFrame && requestAnimationFrame(render);
}
render(true);