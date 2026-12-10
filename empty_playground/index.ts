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
    text("📄", width * 2 / 3, 0, width / 3, height * 2 / 3);

    textSize(40);
    fill("black");
    text(Player1, 0, height * 2 / 3, width, height / 3);
}

let Player1: string = "Its Player 1 turn";
let Player2: string = "Its Player 2 turn";
let Player1choose: string = "";
let Player2choose: string = "";
let currentPlayer: string = "1";


function mouseClicked() {

    const isUpper: boolean = mouseY < height * 2 / 3;
    const isLeft: boolean = mouseX < width / 3;
    const isMiddle: boolean = mouseX > width / 3 && mouseX < width * 2 / 3;
    const isRight: boolean = mouseX > width * 2 / 3;


    if (isUpper) {
        if (isLeft) {
            if (currentPlayer === "1") { Player1choose = "🪨" }
            if (currentPlayer === "2") { Player2choose = "🪨" }
        }
        else if (isMiddle) {
            if (currentPlayer === "1") { Player1choose = "✂️" }
            if (currentPlayer === "2") { Player2choose = "✂️" }
        }
        else if (isRight) {
            if (currentPlayer === "1") { Player1choose = "📄" }
            if (currentPlayer === "2") { Player2choose = "📄" }
        }
    }

    fill("white");
    rect(0, height * 2 / 3, width, height);
    fill("black");
    text(Player2, 0, height * 2 / 3, width, height / 3);


    if (currentPlayer === "2") {

        if ((Player1choose === "🪨" && Player2choose === "✂️") ||
            (Player1choose === "✂️" && Player2choose === "📄") ||
            (Player1choose === "📄" && Player2choose === "🪨")) {
            fill("white");
            rect(0, height * 2 / 3, width, height);
            fill("black");
            text("Player1Win" + Player1choose + Player2choose, 0, height * 2 / 3, width, height / 3)
        }
        if ((Player1choose === "🪨" && Player2choose === "📄") ||
            (Player1choose === "✂️" && Player2choose === "🪨") ||
            (Player1choose === "📄" && Player2choose === "✂️")) {
            fill("white");
            rect(0, height * 2 / 3, width, height);
            fill("black");
            text("Player2Win" + Player1choose + Player2choose, 0, height * 2 / 3, width, height / 3)
        }

    }
    if (currentPlayer === "1") { currentPlayer = "2" }
    else currentPlayer = "1";
}




