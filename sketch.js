let parentDiv;
let canvas;

function setup() {
    parentDiv = document.getElementById('canvas-container');
    let w = parentDiv.offsetWidth;
    let h = parentDiv.offsetHeight;
    
    canvas = createCanvas(w, h);
    canvas.parent('canvas-container');
    
    background(244, 228, 188); // Matches paper color
    noLoop();
    
    // Draw vintage decorative elements
    drawVintagePattern();
    drawNoise();
}

function drawVintagePattern() {
    strokeWeight(1);
    noFill();
    
    let colors = [
        color(85, 107, 47, 50),  // Olive Green transparent
        color(139, 69, 19, 40),  // Saddle Brown transparent
        color(210, 180, 140, 60) // Tan transparent
    ];

    // Flowing lines
    for (let i = 0; i < 50; i++) {
        let y = random(height);
        let c = random(colors);
        stroke(c);
        
        beginShape();
        for (let x = 0; x <= width; x += 20) {
            let angle = map(x, 0, width, 0, TWO_PI * 2);
            let yOff = sin(angle + i * 0.1) * 20;
            let noiseVal = noise(x * 0.01, i * 0.1);
            vertex(x, y + yOff + map(noiseVal, 0, 1, -20, 20));
        }
        endShape();
    }
    
    // Decorative border lines
    stroke(85, 107, 47);
    strokeWeight(2);
    line(0, 5, width, 5);
    line(0, height - 5, width, height - 5);
    
    stroke(139, 69, 19);
    strokeWeight(1);
    line(0, 10, width, 10);
    line(0, height - 10, width, height - 10);
}

function drawNoise() {
    loadPixels();
    for (let i = 0; i < width * height * 4; i += 4) {
        let noiseVal = random(-10, 10);
        pixels[i] = constrain(pixels[i] + noiseVal, 0, 255);
        pixels[i+1] = constrain(pixels[i+1] + noiseVal, 0, 255);
        pixels[i+2] = constrain(pixels[i+2] + noiseVal, 0, 255);
    }
    updatePixels();
}

function windowResized() {
    let w = parentDiv.offsetWidth;
    let h = parentDiv.offsetHeight;
    resizeCanvas(w, h);
    background(244, 228, 188);
    drawVintagePattern();
    drawNoise();
}
