let width = 400;
let height = 300;


let widthDiff = width / 3;
let heightDiff = height / 3;

let P1 = 'X';
let P2 = 'O';
let curr = P1;
let gameboard = [['','',''],
                ['','',''],
                ['','','']];


let turnState;
function setup() {
  // Create the canvas (adjust width and height as needed)
  let canvas = createCanvas(width, height);
  canvas.id('canvas');
  canvas.style('border', '5px solid rgb(34, 139, 34)');
  canvas.style('border-radius', '15px');
  canvas.style('background-color', 'rgb(108, 236, 97)');

  canvas.style('margin', '25px');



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

 
  outcomeContainer = createDiv();

  outcomeContainer.id('outcome-container');

  let body = select('body');

  
  body.child(gameContainer);
  gameContainer.child(gameBoardContainer);

  gameBoardContainer.child(canvas);
  
  turnState = createP('Turn: P1 (X)')

}


function mousePressed(){
  let j = floor(mouseX / widthDiff);
  let i = floor(mouseY / heightDiff);
  console.log(i + ' ' + j);
  if (curr == P1){
    if (gameboard[i][j] == ''){
      gameboard[i][j] = P1;
      curr = P2;
      if (checkWin() == P1){
        turnState.html('P1 Wins!');
      }
      else{
        turnState.html('Turn: P2 (O)');
      }
    }
  }
  else if (curr == P2){
    if (gameboard[i][j] == ''){
      gameboard[i][j] = P2;
      curr = P1;
      if (checkWin() == P2){
        turnState.html('P2 Wins!');
      }else{
        turnState.html('Turn: P1 (X)');
      }
      
      
    }
  }

  //console.log(gameboard);
  
}

function equal(P, posOne, posTwo, posThree){

    return P == posOne && posOne == posTwo && posTwo == posThree;
}

function checkWin(){
  winStates = [[[0,0], [0,1], [0,2]],
               [[1,0], [1,1], [1,2]],
               [[2,0], [2,1], [2,2]],
               [[0,0], [1,0], [2,0]],
               [[0,1], [1,1], [2,1]],
               [[0,2], [1,2], [2,2]],
               [[0,0], [1,1], [2,2]],
               [[2,0], [1,1], [0,2]]
];
  for (let s = 0; s < 8; s++){
    let pairOne, pairTwo, pairThree, posOne, posTwo, posThree;
    //[pairOne, pairTwo, pairThree] = state;
    [pairOne, pairTwo, pairThree] = winStates[s]
    posOne =  gameboard[pairOne[0]][pairOne[1]]
    posTwo =  gameboard[pairTwo[0]][pairTwo[1]]
    posThree = gameboard[pairThree[0]][pairThree[1]]
    
    console.log(posOne + " " + posTwo + ' ' + posThree)
    if (equal(P1, posOne, posTwo, posThree)){
      return P1;
    } else if (equal(P2, posOne, posTwo, posThree)){
      return P2;
    }
  }
    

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
        stroke('black');
        fill('silver');
        text('X', xpos, ypos);
        
        //noFill();
        //ellipse(xpos, ypos, rad*2);
      }else if (p == P2){
        stroke('black');
        fill('gold');
        text('O', xpos, ypos);
  
        //line(xpos - rad, ypos - rad, xpos + rad, ypos + rad);
        //line(xpos + rad, ypos - rad, xpos - rad, ypos + rad);
      }

    }
  }
}