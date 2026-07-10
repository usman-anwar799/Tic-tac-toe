let boxes = document.querySelectorAll(".box")
let out = document.querySelector("#out")
let turn0 = true;
     let reloadBtn = document.querySelector("#reloadBtn");
     reloadBtn.addEventListener("click", () => {
         location.reload();
     });
boxes.forEach(boxes => {
    boxes.addEventListener("click", () => {
        if (turn0) {
            boxes.innerText = "O";
            turn0 = false;
        } else {
            boxes.innerText = "X";
            turn0 = true;
        }
        boxes.disabled = true;
        winner()
    })
});
const winpr = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
]
const stop = () => {
    for (btn of boxes) {
        btn.disabled = true;
    }
}
const winner = () => {
    isWinner = false;
    for (let pattern of winpr) {
        // console.log(pattern[0],pattern[1],pattern[2])
        let a = boxes[pattern[0]].innerText;
        let b = boxes[pattern[1]].innerText;
        let c = boxes[pattern[2]].innerText;
        if (a != "" && b != "" && c != "") {
            if (a === b && b === c) {
                out.innerText = `${a} win`
                stop()
                isWinner = true;
            }
        }
    }
if (!isWinner) {
    let fillboxes = 0;
    for (let box of boxes) {
        if (box.innerText != "") {
            fillboxes++
        }
        if (fillboxes === 9) {
            out.innerText = "Match Draw";
        }
    }
}
}