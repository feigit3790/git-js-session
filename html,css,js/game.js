
const arr = [1, 2, 3, 4, 5, 6,7,8,9,10,11,12,13,14,15,16]
const newarr = [0, 0, 0, 0, 0, 0, 0,0,0,0,0,0,0,0,0,0,0]
const rekaarr = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]
const board = document.querySelector("#board")
const back = document.querySelector("#as")

let mone = 0
let first
let sec
let i
let win=0
let final=0
let sucsess=document.createElement("h1")
sucsess.style.fontSize=("50px")
sucsess.style.color=("blue")
sucsess.textContent=("0")
console.log(sucsess);
let finalll=document.createElement("h1")
finalll.style.fontSize=("50px")
finalll.style.color=("blue")
finalll.textContent=("0")
board.appendChild(sucsess)
board.appendChild(finalll)

    const reka = Math.floor(Math.random() * 4) +21;
    console.log(reka);
    back.style.backgroundImage= `url(../img/${reka}.jpg)`
    back.backgroundSize = "100em"


for (let index = 0; index < 32;) {
    const hagrala = Math.floor(Math.random() * arr.length) + 1;
    if (newarr[hagrala] == 2) {
        continue
    }
    newarr[hagrala]++
    index++
    const card = document.createElement("button");
    card.style.height = ("165px")
    card.style.width = ("165px")
    card.style.backgroundSize = ("20em");
    card.style.borderRadius=("10%")
    card.style.margin=("1.8rem")
    card.style.boxShadow=("7px 8px 0 black")
    card.style.borderWidth=("0.3em")
    card.id = hagrala
    card.style.backgroundColor="rgb(64, 208, 248)";
    board.appendChild(card)

    card.addEventListener("click", () => {
        if (mone == 2) {
            return
        }
        card.style.backgroundImage = `url(../img/${card.id}.gif)`
        card.style.backgroundSize = ("100%");
        
        if (mone == 0) {
            mone++
            i=index
            first = card
            return
        }

        if (mone == 1&&i!=index) {
            mone = 0
            sec = card
            if (first.id === sec.id) {
                win++
                sucsess.textContent=win
                setTimeout(()=>{
                first.style.visibility = "hidden"
                sec.style.visibility = "hidden"},300)
            }
            else {
                final++
                finalll.textContent=final
                setTimeout(()=>{
                first.style.background = "pink";
                sec.style.background = "pink";}, 300)
            }

        }
        if(win===arr.length){
            setTimeout(()=>{
            alert("wow!! you get it");}, 800)
        }
    })
}



