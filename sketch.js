let r = 235;
let g = 197;
let b = 95;
let gridSize = 25;
let padding = 100;

let squareXpos = 100;
let rgbValuesXpos = 180;
let sliderXpos = 250;


let rSlider, gSlider, bSlider;
let radioGrid;

let gridButtonOn = document.getElementById("gridButtonOn");
let gridButtonOff = document.getElementById("gridButtonOff");
let modeButtonBW = document.getElementById("modeButtonBW");
let modeButtonColor = document.getElementById("modeButtonColor");
let styleButtonLines = document.getElementById("styleButtonLines");
let styleButtonEllipse = document.getElementById("styleButtonEllipse");


////////////////////////////////////////////////////


function makeSliders() {
  rSlider = createSlider(0, 255, 199);
  rSlider.position(sliderXpos, windowHeight - padding + 20);
  gSlider = createSlider(0, 255, 137);
  gSlider.position(sliderXpos, windowHeight - padding + 40);
  bSlider = createSlider(0, 255, 255);
  bSlider.position(sliderXpos, windowHeight - padding + 60);
}

function makeRGBvalues() {
  fill(0);
  textSize(20);
  noStroke();
  textAlign(LEFT);
  textFont('Arial');
  // text(
  //   `R : ${rSlider.value()}  G : ${gSlider.value()}  B : ${bSlider.value()}`,
  //   windowWidth - padding,
  //   windowHeight - 30
  // );
  
  text(`R : ${rSlider.value()}`, rgbValuesXpos, windowHeight - padding + 35);
    text(`G : ${gSlider.value()}`, rgbValuesXpos, windowHeight - padding + 55);
      text(`B : ${bSlider.value()}`, rgbValuesXpos, windowHeight - padding + 75);
}

function makeRGBsquare() {
  stroke(0);
  fill(rSlider.value(), gSlider.value(), bSlider.value());
  square(squareXpos, windowHeight - padding + 20, 55);
}


function drawGrid() {
  noFill();
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      stroke(230);
      square(x, y, gridSize);
    }
  }
}

function checkOn() {
  gridButtonOn.checked;
}

function checkOff() {
  gridButtonOff.checked;
}

function checkBW() {
  modeButtonBW.checked;
}

function checkColor() {
  modeButtonColor.checked;
}

function checkLines(){
  styleButtonLines.checked;
}

function checkEllipse(){
  styleButtonEllipse.checked;
}

function saveDrawing() {
  saveCanvas(canvas, 'rgb-translation', 'jpg');
}


////////////////////////////////////////////////////


function preload(){
  font = loadFont('assets/NationalPark-Regular.ttf');
  
}

function setup() {
  canvas = createCanvas(windowWidth, windowHeight);
  
  let sliders = makeSliders();
  button = createButton("SAVE");
  button.mousePressed(saveDrawing);
  button.class("saveButton");
  
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  rSlider.remove();
  gSlider.remove();
  bSlider.remove();
  makeSliders();
  // radioGrid.remove();
  //makeRadioGrid();
}



function draw() {
  //clear();
  background(255);
  makeRGBvalues();
  makeRGBsquare();

  
  // *** GRID CONTROL *** //
  if (gridButtonOn.checked) {
    noFill();
    for (x = padding; x <= width - padding; x = x + gridSize) {
      for (y = padding; y <= height - padding * 2; y = y + gridSize) {
        stroke(0);
        square(x, y, gridSize);
      }
    }
  }
  if (gridButtonOff.checked) {
  }
  
  
    // *** MODE CONTROL *** // 
  if (modeButtonBW.checked && styleButtonLines.checked) {
      stroke(0);

  // r //
  stroke(0);
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let rxy = map(rSlider.value(), 0, 255, 0, gridSize);
      line(x, y, x + rxy / 2, y + rxy);
    }
  }

  // g //
  for (
    x = padding + gridSize;
    x <= width - padding + gridSize;
    x = x + gridSize
  ) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let gxy = map(gSlider.value(), 0, 255, 0, gridSize);
      line(x, y, x - gxy / 2, y + gxy / 2);
    }
  }

  // b //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (
      y = padding + gridSize;
      y <= height - padding * 2 + gridSize;
      y = y + gridSize
    ) {
      let bxy = map(bSlider.value(), 0, 255, 0, gridSize);
      line(x, y, x + bxy, y - bxy / 2);
    }
  }
    }
  else if (modeButtonColor.checked && styleButtonLines.checked) {
    
    // r //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let rxy = map(rSlider.value(), 0, 255, 0, gridSize);
      stroke(255, 0, 0);
      line(x, y, x + rxy / 2, y + rxy);
    }
  }

  // g //
  for (
    x = padding + gridSize;
    x <= width - padding + gridSize;
    x = x + gridSize
  ) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let gxy = map(gSlider.value(), 0, 255, 0, gridSize);
      stroke(0, 255, 0);
      line(x, y, x - gxy / 2, y + gxy / 2);
    }
  }

  // b //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (
      y = padding + gridSize;
      y <= height - padding * 2 + gridSize;
      y = y + gridSize
    ) {
      let bxy = map(bSlider.value(), 0, 255, 0, gridSize);
      stroke(0, 0, 255);
      line(x, y, x + bxy, y - bxy / 2);
    }
  }
    
    

  }
  else if (modeButtonBW.checked && styleButtonEllipse.checked) {
    stroke(0);
  noFill();
  // r //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let rxy = map(rSlider.value(), 0, 255, 0, gridSize);
      ellipse(x + gridSize/2, y + gridSize/2, rxy, gridSize);
    }
  }

  // g //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let gxy = map(gSlider.value(), 0, 255, 0, gridSize);
      ellipse(x + gridSize/2, y + gridSize/2, gridSize, gxy);
    }
  }

  // b //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let bxy = map(bSlider.value(), 0, 255, 0, gridSize);
      ellipse(x + gridSize/2, y + gridSize/2, bxy, bxy);
    }
  }
    
    
  }
  else if (modeButtonColor.checked && styleButtonEllipse.checked) {
  
    noFill();
    // r //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let rxy = map(rSlider.value(), 0, 255, 0, gridSize);
     stroke(255, 0, 0);
      ellipse(x + gridSize/2, y + gridSize/2, rxy, gridSize);
    }
  }

  // g //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let gxy = map(gSlider.value(), 0, 255, 0, gridSize);
      stroke(0, 255, 0);
      ellipse(x + gridSize/2, y + gridSize/2, gridSize, gxy);
    }
  }

  // b //
  for (x = padding; x <= width - padding; x = x + gridSize) {
    for (y = padding; y <= height - padding * 2; y = y + gridSize) {
      let bxy = map(bSlider.value(), 0, 255, 0, gridSize);
      stroke(0, 0, 255);
      ellipse(x + gridSize/2, y + gridSize/2, bxy, bxy);
    }
  }
  }
  
  
  

}
