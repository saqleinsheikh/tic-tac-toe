let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector("#reset-btn")
let newGameBtn = document.querySelector("#new-btn")
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")
let turnO = true;

let winnigPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
] 

const resetGame = () =>{
turnO = true
enabledbtn()
msgContainer.classList.add("hide")

}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("button was clciked");
        if (turnO) {
            box.innerHTML = "O";
            turnO = false
        } else {
            box.innerHTML = "X"
            turnO = true;
        }
        box.disabled = true;
        checkWinner()
    })
})

const disabledbtn = () =>{
    for (let box of boxes){
        box.disabled = true;
    }
}
const enabledbtn = () =>{
    for (let box of boxes){
        box.disabled = false;
        box.innerText = ""
    }
}

const showWinner = (winner)=>{
    msg.innerText = `congratulations, winner is ${winner} `
    msgContainer.classList.remove("hide")
    disabledbtn()
}


const checkWinner = () => {
    for (let pattern of winnigPattern) {
        pos1val = boxes[pattern[0]].innerText;
        pos2val = boxes[pattern[1]].innerText;
        pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("winner",pos1val);
                showWinner(pos1val)
            }
        }
    }
}
newGameBtn.addEventListener("click",resetGame)
resetBtn.addEventListener("click",resetGame)