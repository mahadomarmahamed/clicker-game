let score = 0
let autoClickers = 2

function clickCookie(){
    score++
    updateScore()
}

function buyUpgrade(){
    if(score >= 50){
        score -= 50
        autoClickers++
        updateScore()
    }
}

function updateScore(){
    document.getElementById("score").innerText = "Score: " + score
}

setInterval(function(){
    score += autoClickers
    updateScore()
},1000)
