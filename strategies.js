function randomChoice(){
    let possibleChoices = [];
    for (let i = 0; i < 3; i++){
      for (let j = 0; j < 3; j++){
        if (gameboard[i][j] == ''){
          possibleChoices.push({i , j});
  
        }
      }
    }
    let randomChoice = Math.floor((Math.random()*possibleChoices.length));

    choice = possibleChoices[randomChoice];

    gameboard[choice.i][choice.j] = P2;
  
    if (checkWin() == P2){
      turnState.html('P2 Wins!');
      replayBox.show();
    }else if(checkTie()){
      turnState.html('Tie game!');
      replayBox.show();
    }
    else{
      turnState.html('Turn: P1 (X)');
    }
    
    curr = P1;
    
  }

function findOptimalChoice(){
    let bestScore = -Infinity;
    let bestMove;
    for (let i = 0; i < 3; i++){
        for (let j = 0; j < 3; j++){
            if (gameboard[i][j] == ''){
                gameboard[i][j] = P2;
                let currScore = minimax(gameboard, false);
                gameboard[i][j] = '';
            
                if (currScore > bestScore){
                    console.log('score: ' + currScore)
                    bestScore = currScore;
                    bestMove = { i, j };
                }
            }
        }
    }
    gameboard[bestMove.i][bestMove.j] = P2;
    if (checkWin() == P2){
        turnState.html('P2 Wins!');
        replayBox.show();
    }else if(checkTie()){
        turnState.html('Tie game!');
        replayBox.show();
    }
    else{
        turnState.html('Turn: P1 (X)');
    }

    curr = P1;

}
   
function minimax(gameboard, isMaximizing){

    let result = checkWin();


    let optimalScore
    if (result !== null){
        return minimaxWeights[result];
    }
    if (isMaximizing){
        optimalScore = -Infinity;
        for (var i = 0; i < 3; i++){
            for (var j = 0; j < 3; j++){
                if (gameboard[i][j] == ''){
                    gameboard[i][j] = P2;
                    score = minimax(gameboard, false);
                    gameboard[i][j] = '';
                    optimalScore = max(score, optimalScore);

                }
            }
        } return optimalScore;
    } else{
        optimalScore = Infinity;
        for (var i = 0; i < 3; i++){
            for(var j = 0; j < 3; j++){
                if(gameboard[i][j] == ''){
                    gameboard[i][j] = P1;
                    score = minimax(gameboard, true);
                    gameboard[i][j] = ''
                    optimalScore = min(score, optimalScore);
                }
            }
        }
        return optimalScore;
    }

}