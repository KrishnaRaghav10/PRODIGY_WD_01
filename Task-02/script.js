let startTime;
let elapsed = 0;
let timerInterval;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function formatTime(time){

let ms = time % 1000;

let sec = Math.floor(time/1000)%60;

let min = Math.floor(time/60000)%60;

let hr = Math.floor(time/3600000);

return (
String(hr).padStart(2,'0')+":"
+
String(min).padStart(2,'0')+":"
+
String(sec).padStart(2,'0')+"."
+
String(ms).padStart(3,'0')
);

}

function update(){

elapsed = Date.now()-startTime;

display.textContent = formatTime(elapsed);

}

document.getElementById("start").onclick=()=>{

if(timerInterval) return;

startTime = Date.now()-elapsed;

timerInterval = setInterval(update,10);

};

document.getElementById("pause").onclick=()=>{

clearInterval(timerInterval);

timerInterval = null;

};

document.getElementById("reset").onclick=()=>{

clearInterval(timerInterval);

timerInterval = null;

elapsed=0;

display.textContent="00:00:00.000";

lapList.innerHTML="";

};

document.getElementById("lap").onclick=()=>{

if(elapsed===0) return;

let li=document.createElement("li");

li.textContent="Lap "+(lapList.children.length+1)+" : "+formatTime(elapsed);

lapList.prepend(li);

};