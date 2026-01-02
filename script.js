const output = ['keo', 'bua', 'bao']; 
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
let humanScore = 0, computerScore = 0; 
let h = -1, c = -1; 

//main(); 
const diem_player = document.querySelector(".diem"); 
const diem_computer = document.querySelector(".diem.computer"); 
const chon_player = document.querySelector(".chon.player"); 
const chon_computer = document.querySelector(".chon.computer"); 
diem_player.textContent = String(humanScore); 
diem_computer.textContent = String(computerScore); 
const playE = document.querySelector("button.play"); 
playE.addEventListener("click", main); 
const restartE = document.querySelector("button.restart"); 
restartE.addEventListener("click", () => {
    humanScore = 0; 
    computerScore = 0; 
    diem_player.textContent = String(humanScore); 
    diem_computer.textContent = String(computerScore); 
    chon_player.textContent = "N/A"; 
    chon_computer.textContent = "N/A";  
})
function main() {
    let result = playRound(h = getHumanChoice(), c = getComputerChoice()); 
    console.log(output[h], output[c]); 
    if(result == 0) {
        console.log("HUMAN"); 
        chon_player.textContent = "Thang"; 
        chon_computer.textContent = "Thua"; 
        humanScore += 1; 
        diem_player.textContent = String(humanScore);
    }
    else if(result == 1) {
        console.log("Computer");  
        chon_player.textContent = "Thua"; 
        chon_computer.textContent = "Thang"; 
        computerScore += 1; 
        diem_computer.textContent = String(computerScore); 
    }
    else {
        console.log("HOA"); 
        chon_player.textContent = "Hoa"; 
        chon_computer.textContent = "Hoa"; 
    }
    return; 
}