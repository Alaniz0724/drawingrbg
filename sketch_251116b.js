let x = 1;

function setup() {
createCanvas(900,1200);
background(0, 26, 51);
}

function draw()  {
drawingcanvas();
}

function drawingcanvas(){
  x = random(1,10);
  fill(255);
  // Dark blue color
if (mouseIsPressed){
    if (x>1){
      fill(0, 0, 255);
      ellipse(mouseX, mouseY, 80, 80); // Blue circle
} 
    if (x>4){
      fill(255, 0, 0);
      ellipse(mouseX, mouseY, 80, 80);
    }
     if (x>7){
      fill(0, 255, 0);
      ellipse(mouseX, mouseY, 80, 80);
    }
  }
}
