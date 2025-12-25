const output = ['rock', 'paper', 'scissors']; 
function getComputerChoice() {
    let val = Math.floor(Math.random() * 3); 
    return val;   
}; 

function getHumanChoice() {
    let input = prompt("INPUT: "); 
    input = input.toLowerCase(); 
    return output.findIndex((e) => {return e === input}); 
}

function playRound(human, computer) {
    if(human == (computer - 1 + 3) % 3) return 1; 
    if(computer == (human - 1 + 3) % 3) return 0; 
    return -1; 
}

function main() {
    let humanScore = 0, computerScore = 0; 
    let result = playRound(h = getHumanChoice(), c = getComputerChoice()); 
    console.log(h, c); 
    if(result == 0) console.log("HUMAN"); 
    else if(result == 1) console.log("Computer");  
    else {
        console.log("HOA")
    }
    return; 
}

main(); 

