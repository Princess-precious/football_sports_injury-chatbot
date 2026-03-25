function sendMessage(){

let input = document.getElementById("userInput").value;

if(input === "") return;

addMessage(input, "user");

botReply(input);

document.getElementById("userInput").value = "";

}


function addMessage(text, sender){

let chatbox = document.getElementById("chatbox");

let msgDiv = document.createElement("div");

msgDiv.classList.add("message");
msgDiv.classList.add(sender);

msgDiv.innerText = text;

chatbox.appendChild(msgDiv);

chatbox.scrollTop = chatbox.scrollHeight;

}


/* =========================
   SPORTS & INJURY DATABASE
========================= */

const injuries = {

"acl": "ACL injury is a tear in the knee ligament. It is common in football and may require surgery and rehabilitation.",

"hamstring": "Hamstring injury affects the back of the thigh and happens during sprinting or sudden movement.",

"ankle sprain": "An ankle sprain occurs when the ankle twists or rolls, stretching the ligaments.",

"concussion": "A concussion is a brain injury caused by a blow to the head during sports.",

"groin": "Groin injury affects inner thigh muscles and is common in football players.",

"knee injury": "Knee injuries involve damage to ligaments, cartilage, or bones in the knee.",

"muscle strain": "Muscle strain happens when a muscle is overstretched or torn.",

"fracture": "A fracture is a broken bone caused by impact or stress.",

"dislocation": "Dislocation occurs when a joint is forced out of position.",

"sports injury": "Sports injuries happen during physical activity and include sprains, strains and fractures.",

"injury prevention": "Prevent injuries by warming up, stretching, and using proper equipment.",

"treatment": "Treatment includes rest, ice, compression, elevation and physiotherapy.",

"recovery": "Recovery depends on the injury. Minor injuries take weeks while serious ones take months.",

"rehabilitation": "Rehabilitation helps injured players recover through exercises and therapy."

};


/* =========================
   BOT LOGIC
========================= */

function botReply(message){

let msg = message.toLowerCase();


for(let key in injuries){

if(msg.includes(key)){

addMessage(injuries[key], "bot");
return;

}

}


/* If not injury → search football */
searchFootball(message);

}


/* =========================
   FOOTBALL API (TEAMS)
========================= */

async function searchFootball(query){

addMessage("Searching football data...", "bot");

try{

const response = await fetch("https://v3.football.api-sports.io/teams?search=" + query, {

method: "GET",

headers: {
"x-apisports-key": "4488448f96e79f4ca6c6e2c5e7453212"
}

});

const data = await response.json();


if(data.response.length > 0){

let team = data.response[0].team.name;
let country = data.response[0].team.country;
let founded = data.response[0].team.founded;

addMessage(team + " is a football club from " + country + " founded in " + founded + ".", "bot");

}else{

searchPlayer(query);

}

}catch{

addMessage("Error connecting to football API.", "bot");

}

}


/* =========================
   PLAYER SEARCH
========================= */

async function searchPlayer(query){

try{

const response = await fetch("https://v3.football.api-sports.io/players?search=" + query, {

method: "GET",

headers: {
"x-apisports-key": "4488448f96e79f4ca6c6e2c5e7453212"
}

});

const data = await response.json();


if(data.response.length > 0){

let player = data.response[0].player.name;
let age = data.response[0].player.age;
let nationality = data.response[0].player.nationality;

addMessage(player + " is a " + nationality + " football player aged " + age + ".", "bot");

}else{

addMessage("Sorry, I couldn't find that information.", "bot");

}

}catch{

addMessage("Error searching player data.", "bot");

}

}