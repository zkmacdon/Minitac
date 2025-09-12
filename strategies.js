function randomChoice(){
    let possibleChoices = [];
    for (let i = 0; i < 3; i++){
      for (let j = 0; j < 3; j++){
        if (gameboard[i][j] == ''){
          possibleChoices.push({i , j});
  
        }
      }
    }
    let randomChoice = Math.floor((Math.random()*9));
  
    choice = possibleChoices[randomChoice];
  
    gameboard[choice.i][choice.j] = P2;
  
    if (checkWin() == P2){
      turnState.html('P2 Wins!');
    }else if(checkTie()){
      turnState.html('Tie game!');
    }
    else{
      turnState.html('Turn: P1 (X)');
    }
    
    curr = P1;
    
  }