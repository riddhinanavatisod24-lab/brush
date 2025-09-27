let layer;
function setup() {
  createCanvas(400, 400, WEBGL);
  layer = createFramebuffer();

  describe('a line of spheres going off into the distance');
}
function draw() {
  noStroke();
 
  // Draw a scene to a framebuffer
  layer.begin();
  background(255)
  ambientLight(100);
  directionalLight(255, 255, 255, -1, 1, -1);
  ambientMaterial(52, 58, 235);
  fill(255)
  specularMaterial(255);
  shininess(150);
  // Draw some spheres receding into the distance
  let n = 8;
  for (let i = 0; i < n; i += 1) {
    push();
    translate(
      map(i, 0, n-1, -100, 750),
      20,
      i * -200
    );
    sphere(100, 60, 30);
    pop();
  }
  layer.end();


  // Visualize either the color or the depth
  push();
  if (mouseIsPressed) {
    texture(layer.depth);
  } else {
    texture(layer.color);
  }
  plane(width, height);
  pop();
}