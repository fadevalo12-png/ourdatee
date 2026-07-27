/* =====================================================
   LOVE INVITATION
   SCRIPT.JS
   PART 1
===================================================== */

const pages = document.querySelectorAll(".page");
let currentPage = 0;

/* ==========================================
   SHOW PAGE
========================================== */

function showPage(id){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

}

/* ==========================================
   INTRO
========================================== */

window.onload=()=>{

    showPage("intro");

    setTimeout(()=>{

        showPage("opening");

    },4500);

}

/* ==========================================
   NEXT PAGE
========================================== */

function nextPage(id){

    showPage(id);

}

/* ==========================================
   OPEN FIRST ENVELOPE
========================================== */

function openOpening(box){

    box.classList.add("open");

    createFlowerExplosion();

    setTimeout(()=>{

        createFlowerRain();

    },600);

    setTimeout(()=>{

        showPage("invite");

    },2500);

}

/* ==========================================
   OPEN SECOND ENVELOPE
========================================== */

function openInvite(box){

    box.classList.add("open");

    createFlowerExplosion();

    setTimeout(()=>{

        showPage("question");

    },2200);

}

/* ==========================================
   ACCEPT DATE
========================================== */

function acceptDate(){

    createHeartRain();

    setTimeout(()=>{

        showPage("datePage");

    },1800);

}

/* ==========================================
   GAMAU BUTTON
========================================== */

const noButton=document.getElementById("noButton");

function moveButton(){

    const padding=40;

    const maxX=window.innerWidth-noButton.offsetWidth-padding;

    const maxY=window.innerHeight-noButton.offsetHeight-padding;

    const x=Math.random()*maxX;

    const y=Math.random()*maxY;

    noButton.style.position="fixed";

    noButton.style.left=x+"px";

    noButton.style.top=y+"px";

    const text=[

        "Gabisa 😜",

        "Klik yang pink ❤️",

        "Hehe",

        "Yakin? 🥺",

        "Salah Tombol 😆",

        "Aku Kabur 😎"

    ];

    noButton.innerHTML=text[
        Math.floor(Math.random()*text.length)
    ];

}

/* ==========================================
   FLOWER EXPLOSION
========================================== */

function createFlowerExplosion(){

    const container=document.getElementById("flower-container");

    for(let i=0;i<80;i++){

        const flower=document.createElement("div");

        flower.innerHTML="🌸";

        flower.className="flower";

        flower.style.left="50%";

        flower.style.top="50%";

        flower.style.fontSize=
        (18+Math.random()*25)+"px";

        const x=(Math.random()-0.5)*900;

        const y=(Math.random()-0.5)*900;

        flower.animate([

            {

                transform:
                "translate(0,0) scale(0)",

                opacity:1

            },

            {

                transform:
                `translate(${x}px,${y}px)
                rotate(${Math.random()*720}deg)
                scale(1.4)`,

                opacity:0

            }

        ],{

            duration:1800,

            easing:"ease-out"

        });

        container.appendChild(flower);

        setTimeout(()=>{

            flower.remove();

        },1800);

    }

}

/* ==========================================
   FLOWER RAIN
========================================== */

function createFlowerRain(){

    const container=document.getElementById("flower-container");

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            const flower=document.createElement("div");

            flower.className="flower";

            flower.innerHTML="🌸";

            flower.style.left=
            Math.random()*100+"vw";

            flower.style.fontSize=
            (15+Math.random()*20)+"px";

            flower.style.animationDuration=
            (4+Math.random()*5)+"s";

            container.appendChild(flower);

            setTimeout(()=>{

                flower.remove();

            },9000);

        },i*80);

    }

}

/* ==========================================
   HEART RAIN
========================================== */

function createHeartRain(){

    for(let i=0;i<100;i++){

        setTimeout(()=>{

            const heart=document.createElement("div");

            heart.className="heart";

            heart.innerHTML="❤️";

            heart.style.left=
            Math.random()*100+"vw";

            heart.style.fontSize=
            (18+Math.random()*24)+"px";

            heart.style.animationDuration=
            (3+Math.random()*4)+"s";

            document.body.appendChild(heart);

            setTimeout(()=>{

                heart.remove();

            },7000);

        },i*70);

    }

}
/* =====================================================
   LOVE INVITATION
   SCRIPT.JS
   PART 2
===================================================== */

const dataDate = {

    date: "",

    time: "",

    activity: "",

    dresscode: "",

    message: "",

    idea: ""

};


/* ==========================================
   CARD SELECT
========================================== */

document.querySelectorAll("#activityPage .card").forEach(card=>{

    card.addEventListener("click",()=>{

        document
        .querySelectorAll("#activityPage .card")
        .forEach(c=>c.classList.remove("selected"));

        card.classList.add("selected");

        dataDate.activity=
        card.innerText.trim();

    });

});


document.querySelectorAll("#dressPage .card").forEach(card=>{

    card.addEventListener("click",()=>{

        document
        .querySelectorAll("#dressPage .card")
        .forEach(c=>c.classList.remove("selected"));

        card.classList.add("selected");

        dataDate.dresscode=
        card.innerText.trim();

    });

});


/* ==========================================
   DATE
========================================== */

const dateInput=document.getElementById("date");

dateInput.addEventListener("change",()=>{

    dataDate.date=dateInput.value;

});


/* ==========================================
   TIME
========================================== */

const timeInput=document.getElementById("time");

timeInput.addEventListener("change",()=>{

    dataDate.time=timeInput.value;

});


/* ==========================================
   MESSAGE
========================================== */

const messageInput=document.getElementById("message");

messageInput.addEventListener("keyup",()=>{

    dataDate.message=
    messageInput.value;

});


/* ==========================================
   IDEA
========================================== */

const ideaBox=
document.querySelector("#activityPage textarea");

ideaBox.addEventListener("keyup",()=>{

    dataDate.idea=
    ideaBox.value;

});


/* ==========================================
   VALIDATE DATE PAGE
========================================== */

function checkDate(){

    if(dataDate.date==""||dataDate.time==""){

        alert("Pilih tanggal dan jam dulu ❤️");

        return false;

    }

    nextPage("activityPage");

}


/* ==========================================
   VALIDATE ACTIVITY
========================================== */

function checkActivity(){

    if(dataDate.activity==""){

        alert("Pilih aktivitas dulu ❤️");

        return false;

    }

    nextPage("dressPage");

}


/* ==========================================
   VALIDATE DRESSCODE
========================================== */

function checkDress(){

    if(dataDate.dresscode==""){

        alert("Pilih dresscode dulu ❤️");

        return false;

    }

    nextPage("messagePage");

}


/* ==========================================
   HEART WHEN TYPING
========================================== */

messageInput.addEventListener("input",()=>{

    const heart=document.createElement("div");

    heart.innerHTML="💖";

    heart.className="heart";

    heart.style.left=

    (window.innerWidth/2+
    Math.random()*120-60)+"px";

    heart.style.bottom="120px";

    heart.style.fontSize="22px";

    heart.style.animationDuration="3s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },3000);

});


/* ==========================================
   SAVE DATA
========================================== */

function saveData(){

    localStorage.setItem(

        "loveInvitation",

        JSON.stringify(dataDate)

    );

}


/* ==========================================
   LOAD DATA
========================================== */

function loadData(){

    const data=

    localStorage.getItem(

        "loveInvitation"

    );

    if(!data)return;

    const obj=JSON.parse(data);

    Object.assign(dataDate,obj);

}


/* ==========================================
   AUTO SAVE
========================================== */

setInterval(()=>{

    saveData();

},2000);


/* ==========================================
   LOAD WHEN START
========================================== */

loadData();
/* =====================================================
   LOVE INVITATION
   SCRIPT.JS
   PART 3
===================================================== */


/* ==========================================
   CONFIG
========================================== */

const receiver = "Alvina";

const sender = "Ragang";

const whatsapp = "6287868786968";


/* ==========================================
   CREATE TICKET
========================================== */

function createTicket(){

    dataDate.message =
    document.getElementById("message").value;

    const result=document.getElementById("ticketResult");

    result.innerHTML=`

    <p><b>💖 Untuk</b> : ${receiver}</p>

    <p><b>👦 Bersama</b> : ${sender}</p>

    <hr>

    <p>📅 ${dataDate.date}</p>

    <p>🕒 ${dataDate.time}</p>

    <p>🍜 ${dataDate.activity}</p>

    <p>👕 ${dataDate.dresscode}</p>

    <hr>

    <p>💌 ${dataDate.message}</p>

    `;

    makeQRCode();

    nextPage("ticketPage");

}


/* ==========================================
   QR CODE
========================================== */

function makeQRCode(){

    const box=document.getElementById("qrcode");

    box.innerHTML="";

    new QRCode(box,{

        text:
        sender+" & "+receiver,

        width:170,

        height:170,

        colorDark:"#ff4f94",

        colorLight:"#ffffff"

    });

}


/* ==========================================
   DOWNLOAD PNG
========================================== */

function downloadTicket(){

    html2canvas(

        document.getElementById("ticket")

    ).then(canvas=>{

        const link=document.createElement("a");

        link.download="LoveTicket.png";

        link.href=canvas.toDataURL();

        link.click();

    });

}


/* ==========================================
   WHATSAPP
========================================== */

function sendWhatsapp(){

const text=

`Hai ${sender} ❤️

Aku udah siap buat kencan kita 🥰

━━━━━━━━━━━━━━

🗓️ ${dataDate.date}

⏰ ${dataDate.time}

👩‍❤️‍👨 ${dataDate.activity}

👚👕 ${dataDate.dresscode}

💌

${dataDate.message}

━━━━━━━━━━━━━━

See You ❤️`;

window.open(

`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`

);

}


/* ==========================================
   BUTTON EVENT
========================================== */

document
.querySelector(".ticket-buttons button:nth-child(1)")
.onclick=sendWhatsapp;

document
.querySelector(".ticket-buttons button:nth-child(2)")
.onclick=downloadTicket;


/* ==========================================
   MUSIC
========================================== */

const music=document.getElementById("bgm");

let playing=false;

function toggleMusic(){

    if(playing){

        music.pause();

        playing=false;

    }

    else{

        music.play();

        playing=true;

    }

}


/* ==========================================
   MUSIC BUTTON
========================================== */

const musicButton=document.createElement("div");

musicButton.className="music-btn";

musicButton.innerHTML="🎵";

musicButton.onclick=toggleMusic;

document.body.appendChild(musicButton);


/* ==========================================
   CONFETTI
========================================== */

function confetti(){

for(let i=0;i<120;i++){

setTimeout(()=>{

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.background=

`hsl(${Math.random()*360},90%,70%)`;

c.style.animationDuration=

(3+Math.random()*4)+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},7000);

},i*25);

}

}


/* ==========================================
   ACCEPT
========================================== */

const oldAccept=acceptDate;

acceptDate=function(){

confetti();

createHeartRain();

setTimeout(()=>{

showPage("datePage");

},1800);

}


/* ==========================================
   END PAGE
========================================== */

function finishInvitation(){

showPage("ending");

}


/* ==========================================
   EASTER EGG
========================================== */

let loveTap=0;

document.body.addEventListener("click",e=>{

if(

e.target.classList.contains("title")

){

loveTap++;

}

if(loveTap>=5){

alert(

"❤️ Achievement Unlocked ❤️\n\nOfficially Cute Couple 🌸"

);

loveTap=0;

confetti();

}

});


/* ==========================================
   STAR GENERATOR
========================================== */

function createStars(){

for(let i=0;i<80;i++){

const star=document.createElement("div");

star.className="night-star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=

Math.random()*3+"s";

document.body.appendChild(star);

}

}

createStars();


/* ==========================================
   AUTO PLAY MUSIC
========================================== */

document.body.addEventListener(

"click",

()=>{

if(!playing){

music.play();

playing=true;

}

},

{once:true}

);