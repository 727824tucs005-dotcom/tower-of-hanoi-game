 let towers=[[],[],[]]
let diskCount=4
let moves=0
let draggedDisk=null

function init(){

towers=[[],[],[]]
moves=0

document.getElementById("moves").innerText=0
document.getElementById("popup").style.display="none"

document.getElementById("tower0").innerHTML='<div class="rod"></div>'
document.getElementById("tower1").innerHTML='<div class="rod"></div>'
document.getElementById("tower2").innerHTML='<div class="rod"></div>'

for(let i=diskCount;i>=1;i--){

let disk=document.createElement("div")

disk.className="disk"
disk.id="disk"+i
disk.draggable=true

disk.style.width=(50+i*30)+"px"
disk.style.background=randomColor()

disk.addEventListener("dragstart",drag)

document.getElementById("tower0").appendChild(disk)

towers[0].push(disk)

}

}

function randomColor(){
return "#"+Math.floor(Math.random()*16777215).toString(16)
}

function drag(event){
draggedDisk=event.target
}

function allowDrop(event){
event.preventDefault()
}

function drop(event){

event.preventDefault()

let tower=event.currentTarget.id
let towerIndex=parseInt(tower.replace("tower",""))

let fromTower=findTower(draggedDisk)

let topDisk=towers[fromTower][towers[fromTower].length-1]

if(draggedDisk!==topDisk) return

let target=towers[towerIndex]

if(
target.length===0 ||
draggedDisk.offsetWidth < target[target.length-1].offsetWidth
){

towers[fromTower].pop()
towers[towerIndex].push(draggedDisk)

document.getElementById("tower"+towerIndex).appendChild(draggedDisk)

moves++
document.getElementById("moves").innerText=moves

checkWin()

}

}

function findTower(disk){

for(let i=0;i<3;i++){
if(towers[i].includes(disk)) return i
}

}

function checkWin(){

if(towers[2].length===diskCount){
document.getElementById("popup").style.display="flex"
}

}

function restartGame(){
init()
}

function changeDisk(){

diskCount=parseInt(document.getElementById("diskSelect").value)

init()

}

init()