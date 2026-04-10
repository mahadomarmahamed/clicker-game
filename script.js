let score = 1
let autoClickers = 1

// Auto clicker upgrade
let upgradeCost = 50

// Click multiplier upgrade 
let clickMultiplier = 1
let clickUpgradeCost = 1000
let clickUpgradeBought = false

function clickCookie(){
    score += clickMultiplier
    updateScore()
}

// upgrades
function buyUpgrade(){
    if(score >= upgradeCost){
        score -= upgradeCost
        autoClickers++
        updateScore()
    } else {
        alert("Not enough score!")
    }
}

function buyClickUpgrade(){
    if(clickUpgradeBought){
        return
    }

    if(score >= clickUpgradeCost){
        score -= clickUpgradeCost
        clickMultiplier = 2
        clickUpgradeBought = true
        updateScore()
    } else {
        alert("Not enough score!")
    }
}

// autoclicker 
function updateScore(){
    document.getElementById("score").innerText = "Score: " + Math.floor(score)
    document.getElementById("auto").innerText = "Auto Clickers: " + autoClickers


    document.getElementById("upgradeBtn").innerText =
        "Buy Auto Clicker (Cost: " + upgradeCost + ")"


    if(clickUpgradeBought){
        document.getElementById("clickUpgradeBtn").innerText =
            "2x Click Power (Bought)"
        document.getElementById("clickUpgradeBtn").disabled = true
    } else {
        document.getElementById("clickUpgradeBtn").innerText =
            "2x Click Power (Cost: " + clickUpgradeCost + ")"
    }
}


setInterval(function(){
    score += autoClickers
    updateScore()
}, 1000)


let eventActive = false 

function spawnEvent(){
    if(eventActive) return

    eventActive = true
    document.getElementById("eventBtn").style.display = "inline"
}

// animation
function clickEvent(){
    let bonus = Math.floor(score * 0.5) + 50
    score += bonus

    showFloatingText("+" + bonus)

    eventActive = false
    document.getElementById("eventBtn").style.display = "none"

    updateScore()
}

setInterval(function(){
    let chance = Math.random()

    if(chance < 0.20){ 
        spawnEvent()
    }
}, 10000)

// text animation
function showFloatingText(text){
    let container = document.getElementById("floatingContainer")

    let el = document.createElement("div")
    el.className = "floatingText"
    el.innerText = text

    container.appendChild(el)

    setTimeout(() => {
        el.remove()
    }, 1000)
}