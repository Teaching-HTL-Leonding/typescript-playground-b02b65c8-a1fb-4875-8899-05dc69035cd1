function setup() {

    createCanvas(600, 300);

    fill("yellow");
    rect(0, 0, width / 3, height);
    
    fill("blue");
    rect(width / 3, 0, width / 3, height);

    fill("red");
    rect(width * 2 / 3, 0, width / 3, height)

    fill("white");
    rect(0, height * 2 / 3, width, height);

    textSize(90);
    textAlign(CENTER, CENTER);
    text("🪨", 0, 0, width / 3, height * 2 / 3);
    text("✂️", width / 3, 0, width / 3, height * 2 / 3);
    text("🧻", width * 2 / 3 , 0, width / 3, height * 2 / 3);

}



