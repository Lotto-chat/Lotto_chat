let username = ""
let ticket = []
let winning = []
let balance = 100

function updateBalance(){

document.getElementById("balance").innerHTML = balance

}

function login(){

username = document.getElementById("username").value

alert("Welcome " + username)

}

function buyTicket(){

if(balance < 10){

alert("Not enough money")

return

}

balance -= 10

updateBalance()

ticket = []

while(ticket.length < 6){

let num = Math.floor(Math.random()*49)+1

if(!ticket.includes(num)){
ticket.push(num)
}

}

document.getElementById("numbers").innerHTML = ticket.join(" - ")

}

function drawWinning(){

winning = []

while(winning.length < 6){

let num = Math.floor(Math.random()*49)+1

if(!winning.includes(num)){
winning.push(num)
}

}

document.getElementById("winning").innerHTML = winning.join(" - ")

}

function checkWin(){

let match = ticket.filter(n => winning.includes(n))

let prize = 0

if(match.length == 3) prize = 20
if(match.length == 4) prize = 50
if(match.length == 5) prize = 200
if(match.length == 6) prize = 1000

if(prize > 0){

balance += prize

updateBalance()

document.getElementById("result").innerHTML =
"🎉 You matched " + match.length + " numbers and won $" + prize

}else{

document.getElementById("result").innerHTML =
"❌ No win this time"

}

}

function sendMessage(){

let message = document.getElementById("messageInput").value

let chat = document.getElementById("messages")

chat.innerHTML += "<p><b>" + username + ":</b> " + message + "</p>"

chat.scrollTop = chat.scrollHeight

document.getElementById("messageInput").value = ""

}

updateBalance()