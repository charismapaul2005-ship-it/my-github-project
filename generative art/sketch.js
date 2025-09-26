function setup() {
  createCanvas(600, 600);
  background(0);
  noLoop();
}

function draw() {
  for (let i = 0; i < 1000; i++) {
    fill(random(255), random(255), random(255), 100);
    noStroke();
    ellipse(random(width), random(height), random(5, 30));
  }
}
