let stars = [];

function setup() {
  createCanvas(600, 600);
  background(0);
  noStroke();
  
  // Create star objects
  for (let i = 0; i < 1000; i++) {
    stars.push({
      x: random(-width, width),
      y: random(-height, height),
      z: random(width),
      pz: width
    });
  }
}

function draw() {
  background(0, 20); // fading trail effect
  translate(width / 2, height / 2);

  for (let i = 0; i < stars.length; i++) {
    let star = stars[i];

    // Move the star forward
    star.z -= 4;

    if (star.z < 1) {
      star.z = width;
      star.x = random(-width, width);
      star.y = random(-height, height);
      star.pz = width;
    }

    // Perspective projection
    let sx = map(star.x / star.z, 0, 1, 0, width);
    let sy = map(star.y / star.z, 0, 1, 0, height);
    let r = map(star.z, 0, width, 6, 0);

    fill(255);
    ellipse(sx, sy, r, r);

    // Draw the tail
    let px = map(star.x / star.pz, 0, 1, 0, width);
    let py = map(star.y / star.pz, 0, 1, 0, height);

    star.pz = star.z;

    stroke(255);
    line(px, py, sx, sy);
  }
}
