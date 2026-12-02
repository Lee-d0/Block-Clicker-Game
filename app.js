let blocksGain = document.querySelector('span')
let money = document.getElementById("Money")
let sellCost1 = document.getElementById("sell1")
let sellCost10 = document.getElementById("sell10")
let sellCostAll = document.getElementById("sellAll")

let changeToUpgrades = document.getElementById("changeU")

let market = document.getElementById("market")
let upgrades = document.getElementById("upgrades")


console.log(blocksGain)
console.log(money)


let bpcUpgrade = document.getElementById("bpcU")
let bpsUpgrade = document.getElementById("bpsU")

let bpcCost = document.getElementById("bpcC")
let bpsCost = document.getElementById("bpsC")

let bpcBottom = document.getElementById("bpc")
let bpsBottom = document.getElementById("bps")
let bpc = 1
let bps = parseFloat(bpsBottom.innerHTML)

function upgradeBpc(){
    if(parseFloat(money.innerHTML) >= parseFloat(bpcCost.innerHTML)){
        bpc += parseFloat(bpcUpgrade.innerHTML)
        bpcUpgrade.innerHTML = parseFloat(bpcUpgrade.innerHTML) + 1
        money.innerHTML = parseFloat(money.innerHTML) - parseFloat(bpcCost.innerHTML)
        bpcCost.innerHTML = parseFloat(bpcCost.innerHTML) * 2
        bpcBottom.innerHTML = bpc

    }


}

function upgradeBps(){
    if(parseFloat(money.innerHTML) >= parseFloat(bpsCost.innerHTML)){
        bps += parseFloat(bpsUpgrade.innerHTML)
        bpsUpgrade.innerHTML = parseFloat(bpsUpgrade.innerHTML) + 1
        money.innerHTML = parseFloat(money.innerHTML) - parseFloat(bpsCost.innerHTML)
        bpsCost.innerHTML = parseFloat(bpsCost.innerHTML) * 2
        bpsBottom.innerHTML = bps

    }


}

setInterval(() => {
    blocksGain.innerHTML = parseFloat(blocksGain.innerHTML) + bps
},
100)



function increamentBlock(){
    blocksGain.innerHTML = parseFloat(blocksGain.innerHTML) + bpc
}

function sell1(){
    if(parseFloat(blocksGain.innerHTML) >= 1){
        blocksGain.innerHTML = parseFloat(blocksGain.innerHTML) - 1
        money.innerHTML = parseFloat(money.innerHTML) + 1
    }
 
}

function sell10(){
    if(parseFloat(blocksGain.innerHTML) >= 10){
        blocksGain.innerHTML = parseFloat(blocksGain.innerHTML) - 10
        money.innerHTML = parseFloat(money.innerHTML) + 10
    }
}

function sellAll(){
    money.innerHTML = parseFloat(money.innerHTML) + parseFloat(blocksGain.innerHTML)
    blocksGain.innerHTML = 0
}

function changeUpgrades(){
    market.style.display = "none"
    upgrades.style.display = "block"
}
function changeMarket(){
    market.style.display = "block"
    upgrades.style.display = "none"
}

function save(){
    localStorage.clear()
    
}

function load(){

}