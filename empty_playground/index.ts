function setup() {

    createCanvas(600, 300);

    //Orange field
    fill("orange");
    rect(0, 0, width / 3, height);

    //Green field
    fill("green");
    rect(width / 3, 0, width / 3, height);

    //Purple field
    fill("purple");
    rect(width * 2 / 3, 0, width / 3, height);

    //Draw the white stripe
    fill("white");
    rect(0, height * 2 / 3, width, height);

    textSize(80);
    textAlign(CENTER, CENTER);
    fill("white");
    text("1", 0, 0, width / 3, height * 2 / 3);
    text("2", width / 3, 0, width / 3, height * 2 / 3);
    text("3", width * 2 / 3, 0, width / 3, height * 2 / 3);

    textSize(30);
    fill("black");
    text(Player1, 0, height * 2 / 3, width, height / 3)
}
let Player1: string = "Its Player 1 turn"
let Player2: string = "Its Player 2 turn"
let Player1choose: string = ""
let Player2choose: string = ""
let currentPlayer: string = "1"
let Player1Win : string = "Player 1 Win"
let Player2Win : string = "Player 2 Win"


function mouseClicked() {

    const isUpper: boolean = mouseY < height * 2 / 3
    const isLeft: boolean = mouseX < width / 3
    const isMiddle: boolean = mouseX < width * 2 / 3
    const isRight: boolean = mouseX > width * 2 / 3

    if (isUpper) {
        if (isLeft) {
            if (currentPlayer === "1") { Player1choose = "1" }
            if (currentPlayer === "2") { Player2choose = "1" }
        }
        else if (isMiddle) {
            if (currentPlayer === "1") { Player1choose = "2" }
            if (currentPlayer === "2") { Player2choose = "2" }
        }
        else if (isRight) {
            if (currentPlayer === "1") { Player1choose = "3" }
            if (currentPlayer === "2") { Player2choose = "3" }
        }
    }

    fill("white");
    rect(0, height * 2 / 3, width, height);
    fill("black");
    text(Player2, 0, height * 2 / 3, width, height / 3);

    if (currentPlayer === "2") {

        if ((Player1choose === "1" && Player2choose === "1") ||
            (Player1choose === "2" && Player2choose === "2") ||
            (Player1choose === "3" && Player2choose === "3") ||
            (Player1choose === "1" && Player2choose === "3")) {
            fill("white");
            rect(0, height * 2 / 3, width, height);
            fill("black");
            text(Player1Win + "" + Player1choose + "+" + Player2choose, 0, height * 2 / 3, width, height / 3);
        }
        if ((Player1choose === "1" && Player2choose === "2") ||
            (Player1choose === "2" && Player2choose === "1") ||
            (Player1choose === "2" && Player2choose === "3") ||
            (Player1choose === "3" && Player2choose === "2")) {
            fill("white");
            rect(0, height * 2 / 3, width, height);
            fill("black");
            text(Player2Win + "" + Player1choose + "+" +  Player2choose, 0, height * 2 / 3, width, height / 3);
        }
    }
    if (currentPlayer === "1") { currentPlayer = "2" }
    else {currentPlayer = "1"; }
}