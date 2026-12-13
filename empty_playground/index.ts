function setup() {
    createCanvas(400, 240);
    background("white");

    fill("lightblue");
    rect(20, 70, 60, 60);
    rect(320, 70, 60, 60);

    angleMode(DEGREES);
    strokeWeight(2);
    stroke(circleColor);
    noFill();
    circle(200, 100, 160);
    fill(circleColor);
    arc(200, 100, 160, 160, -90, circleArc);

    noStroke();
    textAlign(CENTER, CENTER);
    textSize(50);
    fill("black");
    text("-", 20, 100, 60,);
    text("+", 320, 100, 60,);
    textSize(30);
    text(percent, 200, 210);
}
let percent: number = 50
let circleArc: number = 90
let circleColor: string = "green"

function mouseClicked() {

    const isMinus: boolean = mouseX > 20 && mouseX < 80 &&
        mouseY > 70 && mouseY < 130
    const isPlus: boolean = mouseX > 320 && mouseX < 380 &&
        mouseY > 70 && mouseY < 130

    if (isMinus) {
        if (percent > 0) {
            percent = percent - 10
            circleArc = circleArc - 36
        }
    }
    if (isPlus) {
        if (percent < 100) {
            percent = percent + 10
            circleArc = circleArc + 36
        }
    }
    circleColor = "green"
    if (percent < 30 || percent > 70)
        circleColor = "red"

    noStroke();
    fill("white");
    rect(170, 190, 60, 60);
    rect(90, 10, 200, 200)
    fill("black");
    text(percent, 200, 210);

    angleMode(DEGREES);
    strokeWeight(2);
    stroke(circleColor);
    noFill();
    circle(200, 100, 160);
    fill(circleColor);
    arc(200, 100, 160, 160, -90, circleArc);





}
