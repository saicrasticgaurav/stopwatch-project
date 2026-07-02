let timerdisplay=document.querySelector('.timerDisplay');
let stopBtn=document.getElementById('stopBtn');
let startBtn =document.getElementById('startBtn');
let resetBtn=document.getElementById('resetBtn');


let msec = 0;
let secs = 0;
let mins = 0;

let timerid=null;
startBtn.addEventListener('click',()=>{
    if (timerid!==null) {
        clearInterval(timerid);
    }
    timerid=setInterval(StartTimer,10);
    console.log(timerid);
});
stopBtn.addEventListener('click',()=>{
    clearInterval(timerid);
});
resetBtn.addEventListener('click',()=>{
    clearInterval(timerid);
    timerdisplay.innerHTML='00: 00 : 00';
    msec=secs=mins =0;
});
function StartTimer (){
    msec++;
    if(msec==100){
        msec=0;
        secs++;
        if(secs==60){
            secs=0;
            mins++;
        }
    }

    let msecString = msec < 10 ? `0${msec}` : msec;
    let secsString = secs < 10 ? `0${secs}` : secs;
    let minsString = mins < 10 ? `0${mins}` : mins;
    

    timerdisplay.innerHTML = `${minsString} : ${secsString} : ${msecString}`;

}
