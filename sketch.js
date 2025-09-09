let width = 400;
let height = 300;


let widthDiff = width / 3;
let heightDiff = height / 3;

let P1 = 'X';
let P2 = 'O';
let curr = P2;
let gameboard = [['','',''],
                ['','',''],
                ['','','']];

function setup() {
  // Create the canvas (adjust width and height as needed)
  let canvas = createCanvas(width, height);
  canvas.id('canvas');
  canvas.style('border', '5px solid rgb(34, 139, 34)');
  canvas.style('border-radius', '15px');
  canvas.style('background-color', 'rgb(108, 236, 97)');

  canvas.style('margin-top', '25px');
  canvas.style('margin-bottom', '25px');
  let playerOneContainer = createDiv();
  let playerOneLabel = createP('P1:')
  
  playerOneContainer.id('player1-container');
  playerOneLabel.id('player1-label');

  playerOneLabel.style('color', 'blue');
  playerOneContainer.style('text-align', 'right');
 
  playerOneContainer.style('padding', '15px')

  let gameContainer = createDiv();
  let gameBoardContainer = createDiv();

  gameContainer.id('game-container');
  gameBoardContainer.id('gameboard-container');



  gameContainer.style('display', 'flex')

  gameContainer.style('text-align', 'center');
  gameContainer.style('justify-content', 'center');
  gameContainer.style('align-items', 'center');

 
  gameBoardContainer.style('display', 'flex')
  gameBoardContainer.style('justify-content', 'center');
  gameBoardContainer.style('align-items', 'center');
  gameBoardContainer.style('background-color', 'rgb(34, 139, 34)');
  gameBoardContainer.style('border', '1px solid black')
  gameBoardContainer.style('padding', '10px');
  gameBoardContainer.style('border-radius', '15px')

  canvas.style('padding', '10px')

  let playerTwoContainer = createDiv();
  let playerTwoLabel = createP('P2:')
  playerTwoLabel.id('player2-label')
  playerTwoContainer.id('player2-container');

  playerTwoLabel.style('color', 'orange');
  playerTwoContainer.style('text-align', 'left');

  playerTwoContainer.style('padding', '15px')
  outcomeContainer = createDiv();

  outcomeContainer.id('outcome-container');

  let body = select('body');

  
  body.child(gameContainer);
  gameContainer.child(gameBoardContainer);
  gameBoardContainer.child(playerOneContainer);
  playerTwoContainer.child(playerTwoLabel);
  gameBoardContainer.child(canvas);
  
  
  gameBoardContainer.child(playerTwoContainer);

  playerOneContainer.child(playerOneLabel);

}


function mousePressed(){
  let j = floor(mouseX / widthDiff);
  let i = floor(mouseY / heightDiff);
  console.log(i + ' ' + j);
  if (curr == P1){
    if (gameboard[i][j] == ''){
      gameboard[i][j] = P1;
      curr = P2;
    }
  }
  else if (curr == P2){
    if (gameboard[i][j] == ''){
      gameboard[i][j] = P2;
      curr = P1;
    }
  }

  console.log(gameboard);
}

function draw() {
  background(108, 236, 97);
  strokeWeight(6);
  stroke('#fd71ef');


  line(widthDiff, 0, widthDiff, height);
  line(widthDiff * 2, 0, widthDiff * 2, height);
  line(0, heightDiff, width, heightDiff);
  line(0, heightDiff * 2, width, heightDiff * 2);

  for (let i = 0; i < 3; i++){
    for (let j = 0; j < 3; j++){
      let xpos = widthDiff*j + widthDiff/2 - 15;

      let ypos = heightDiff*i + heightDiff/2 + 15;

      textSize(50);
      let p = gameboard[i][j];
      let rad = widthDiff / 4;
      if (p == P1){
        text('O', xpos, ypos)
        //noFill();
        //ellipse(xpos, ypos, rad*2);
      }else if (p == P2){
        text('X', xpos, ypos)
        //line(xpos - rad, ypos - rad, xpos + rad, ypos + rad);
        //line(xpos + rad, ypos - rad, xpos - rad, ypos + rad);
      }

    }
  }
}