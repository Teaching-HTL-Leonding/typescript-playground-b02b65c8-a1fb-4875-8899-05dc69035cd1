function setup() {
  createCanvas(400, 300);
  background("white");

  strokeWeight(2);
  stroke("darkorange");
  noFill();
  rect(50, 40, 80, 200);
  noStroke();
  fill(rectColor);
  rect(50, 240 - rectHeight, 80, rectHeight);


  fill("lightgray");
  rect(200, 50, 60, 60);
  rect(200, 130, 60, 60);
  rect(200, 210, 140, 40);

  fill("black");
  textSize(30);
  textAlign(CENTER, CENTER);
  text("+", 200, 50, 60, 60);
  text("-", 200, 130, 60, 60);
  text("Reset", 200, 210, 140, 40);
  text(percent, 50, 240, 80, 50);

}
let percent: number = 50
let rectHeight: number = 100
let rectColor: string = "orange"

function mouseClicked() {

  const isPlus: boolean = mouseX > 200 && mouseX < 260 && mouseY > 50 && mouseY < 110
  const isMinus: boolean = mouseX > 200 && mouseX < 260 && mouseY > 130 && mouseY < 190
  const isReset: boolean = mouseX > 200 && mouseX < 340 && mouseY > 210 && mouseY < 250

  if (isPlus) {
    if (percent < 100) {
      percent = percent + 10
      rectHeight = rectHeight + 20
    }
  }
  if (isMinus) {
    if (percent > 0) {
      percent = percent - 10
      rectHeight = rectHeight - 20
    }
  }
  if (isReset) {
    percent = 50
    rectHeight = 100
  }

  rectColor = "orange"
  if (percent < 40) {
    rectColor = "lightgreen"
  }
  if (percent > 80) {
    rectColor = "red"
  }

  noStroke();
  fill("white");
  rect(40, 30, 100, 270);

  strokeWeight(2);
  stroke("darkorange");
  noFill();
  rect(50, 40, 80, 200);

  noStroke();
  fill(rectColor);
  rect(50, 240 - rectHeight, 80, rectHeight);

  fill("black");
  text(percent, 50, 240, 80, 50);



}

