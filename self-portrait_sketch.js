// self-portrait_sketch.js for Abstract Self Portrait (Geometric Style)

let flowers = []; // Array to store flower properties

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);

  rectMode(CENTER);
  ellipseMode(CENTER);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  // --- Background ---
  background(194, 70, 153); // Hex #c24699

  noStroke();

  // --- Color Palette ---
  let skinTone = color(225, 180, 160);
  let neckTone = color(205, 160, 140);
  let hairColor = color(220, 180, 110);
  let beanieColor = color(30, 30, 30);
  let glassesColor = color(20, 20, 20);
  let mouthColor = color(190, 80, 80);
  let lensColor = color(255, 255, 255, 60); // Retain transparency for lenses

  // --- Responsive Sizing ---
  let baseSize = min(width, height) * 0.8;
  let cx = width / 2;
  let cy = height / 2;

  // --- Geometric Drawing (from back to front) ---
  
  // 1. Hair (coming from top of head) - drawn behind head and beanie
  fill(hairColor);
  beginShape();
    vertex(cx - baseSize * 0.27, cy - baseSize * 0.35); // Top-left
    vertex(cx + baseSize * 0.27, cy - baseSize * 0.35); // Top-right
    vertex(cx + baseSize * 0.32, cy + baseSize * 0.15); // Side-right
    vertex(cx + baseSize * 0.28, cy + baseSize * 0.3); // Bottom-right
    vertex(cx - baseSize * 0.28, cy + baseSize * 0.3); // Bottom-left
    vertex(cx - baseSize * 0.32, cy + baseSize * 0.15); // Side-left
  endShape(CLOSE);
  
  // 2. Neck
  fill(neckTone);
  rect(cx, cy + baseSize * 0.4, baseSize * 0.25, baseSize * 0.3);

  // 3. Head (Hexagonal Shape)
  fill(skinTone);
  beginShape();
    vertex(cx, cy + baseSize * 0.35);                      // Chin
    vertex(cx + baseSize * 0.28, cy + baseSize * 0.1);     // Right Jaw
    vertex(cx + baseSize * 0.25, cy - baseSize * 0.25);    // Right Temple
    vertex(cx, cy - baseSize * 0.32);                      // Top of Head
    vertex(cx - baseSize * 0.25, cy - baseSize * 0.25);    // Left Temple
    vertex(cx - baseSize * 0.28, cy + baseSize * 0.1);     // Left Jaw
  endShape(CLOSE);
  
  // 4. Face Shading (Geometric facets)
  fill(0, 0, 0, 10); // Subtle shading
  beginShape();
    vertex(cx, cy + baseSize * 0.35);
    vertex(cx - baseSize * 0.28, cy + baseSize * 0.1);
    vertex(cx - baseSize * 0.25, cy - baseSize * 0.25);
    vertex(cx, cy);
  endShape(CLOSE);

  // 5. Beanie
  fill(beanieColor);
  quad(cx - baseSize * 0.25, cy - baseSize * 0.25, cx + baseSize * 0.25, cy - baseSize * 0.25, cx + baseSize * 0.2, cy - baseSize * 0.35, cx - baseSize * 0.2, cy - baseSize * 0.35);
  rect(cx, cy - baseSize * 0.25, baseSize * 0.52, baseSize * 0.08);

  // 6. Nose (A simple triangle)
  fill(neckTone); 
  triangle(cx, cy, cx + baseSize * 0.03, cy + baseSize * 0.1, cx - baseSize * 0.03, cy + baseSize * 0.1);

  // 7. Glasses (Reverted to previous state: no temple arms, lenses fill frames)
  let glassesY = cy - baseSize * 0.06;
  let eyeDist = baseSize * 0.14;
  let frameSize = baseSize * 0.12; // Thinner frame size

  // Bridge of the glasses
  fill(glassesColor);
  rect(cx, glassesY, eyeDist * 0.8, frameSize * 0.1); 
  
  // Outer Frames (left and right)
  rect(cx - eyeDist, glassesY, frameSize, frameSize); 
  rect(cx + eyeDist, glassesY, frameSize, frameSize); 
  
  // Lenses (drawn over frames, same size, transparent)
  fill(lensColor); // Transparent white
  rect(cx - eyeDist, glassesY, frameSize, frameSize); // Left lens
  rect(cx + eyeDist, glassesY, frameSize, frameSize); // Right lens
  
  // 8. Eyes - drawn over lenses (no glints)
  fill(50, 40, 30);
  let eyeSize = frameSize * 0.5; // Eyes scaled to fill lens area
  rect(cx - eyeDist, glassesY, eyeSize, eyeSize);
  rect(cx + eyeDist, glassesY, eyeSize, eyeSize);
  
  // 9. Mouth (geometric smile)
  fill(mouthColor);
  beginShape();
    vertex(cx - baseSize * 0.12, cy + baseSize * 0.18); 
    vertex(cx + baseSize * 0.12, cy + baseSize * 0.18); 
    vertex(cx + baseSize * 0.08, cy + baseSize * 0.22); 
    vertex(cx - baseSize * 0.08, cy + baseSize * 0.22); 
  endShape(CLOSE);
}