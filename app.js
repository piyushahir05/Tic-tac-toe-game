let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let newGame=document.querySelector("#new-Game-btn");
let draw=document.querySelector("#draw");

let turn0 = true;
let count=0;
let isGameOver=false;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [6, 7, 8],
    [3, 4, 5]
];
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "O";
            box.classList.add("O-style");
            turn0 = false;
        }
        else {
            box.innerText = "X";
            box.classList.add("X-style");
            turn0 = true;
        }
        box.disabled = true;
        count++;
        if(count===9){
            checkWinner();
            ifDraw();
        }
        else{
            checkWinner();
        }
    });
});

const ifDraw=()=>{
    if(!isGameOver){
    msg.innerText="The game is draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
    isGameOver=true;
    }
}

const showWinnner=(winner) =>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    isGameOver=true;

}
const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                console.log(`winner is ${pos1Val}`);
                showWinnner(pos1Val);
            }
            
        }
    }

};
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }

}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }

}
const resetGame=()=>{
    count=0;
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");
    isGameOver=false;
    msg.innerText = "";
}

resetBtn.addEventListener("click",resetGame);
newGame.addEventListener("click",resetGame);