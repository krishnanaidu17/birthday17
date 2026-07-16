/*====================================================
        PREMIUM BIRTHDAY SURPRISE V2
              SCRIPT.JS PART 1
====================================================*/


document.addEventListener("DOMContentLoaded", () => {


    // ==========================================
    // ELEMENTS
    // ==========================================

    const loader = document.getElementById("loader");

    const cursorGlow =
    document.getElementById("cursorGlow");

    const startBtn =
    document.getElementById("startBtn");

    const hero =
    document.querySelector(".hero");

    const heroCard =
    document.querySelector(".glass-card");


    const countdownSection =
    document.getElementById("countdown");


    const countNumber =
    document.getElementById("countNumber");


    const giftSection =
    document.getElementById("giftSection");



    // ==========================================
    // LOADER
    // ==========================================

    if(loader){

        setTimeout(()=>{

            loader.style.opacity="0";

            setTimeout(()=>{

                loader.style.display="none";

            },1000);


        },1500);

    }



    // ==========================================
    // CURSOR GLOW
    // ==========================================

    if(cursorGlow){

        document.addEventListener(
            "mousemove",
            (e)=>{

                cursorGlow.style.left =
                e.clientX - 80 + "px";


                cursorGlow.style.top =
                e.clientY - 80 + "px";

            }
        );

    }



    // ==========================================
    // HERO CARD ANIMATION
    // ==========================================

    if(heroCard){

        heroCard.style.opacity="0";

        heroCard.style.transform=
        "translateY(50px)";


        setTimeout(()=>{


            heroCard.style.transition=
            "1s ease";


            heroCard.style.opacity="1";


            heroCard.style.transform=
            "translateY(0)";


        },500);

    }



    // ==========================================
    // START SURPRISE BUTTON
    // ==========================================


    if(startBtn){


        startBtn.addEventListener(
            "click",
            ()=>{


            startBtn.disabled=true;


            startBtn.innerHTML=
            "Preparing Surprise ✨";



            hero.style.opacity="0";

            hero.style.transform=
            "scale(.95)";



            setTimeout(()=>{


                hero.style.display="none";



                if(countdownSection){

                    countdownSection
                    .classList
                    .remove("hidden");


                    countdownSection
                    .classList
                    .add("show");


                }



                startCountdown();



            },1000);



        });


    }





    // ==========================================
    // COUNTDOWN FUNCTION
    // ==========================================


    function startCountdown(){


        const numbers=[
            "3",
            "2",
            "1",
            "🎉"
        ];


        let index=0;



        countNumber.innerHTML=
        numbers[index];



        const timer=setInterval(()=>{


            index++;



            if(index < numbers.length){


                countNumber.innerHTML=
                numbers[index];



                countNumber.style.animation=
                "none";


                void countNumber.offsetWidth;



                countNumber.style.animation=
                "countPulse 1s infinite";


            }


            else{


                clearInterval(timer);


                showGift();


            }



        },1000);



    }




    // ==========================================
    // SHOW GIFT SECTION
    // ==========================================


    function showGift(){


        countdownSection
        .classList
        .add("section-hide");



        setTimeout(()=>{


            countdownSection
            .classList
            .add("hidden");



            giftSection
            .classList
            .remove("hidden");



            giftSection
            .classList
            .add("show");



        },800);



    }

/*====================================================
        PREMIUM BIRTHDAY SURPRISE V2
              SCRIPT.JS PART 2

        GIFT OPENING SYSTEM
====================================================*/


// ==========================================
// ELEMENTS
// ==========================================


const giftBox =
document.getElementById("giftBox");


const birthdayMusic =
document.getElementById("birthdayMusic");


const fireworksCanvas =
document.getElementById("fireworksCanvas");



let giftOpened = false;



// ==========================================
// GIFT CLICK EVENT
// ==========================================


if(giftBox){


    giftBox.addEventListener(
        "click",
        ()=>{


        if(giftOpened)
        return;



        giftOpened=true;



        // Open gift animation

        giftBox.classList.add("open");



        // Start music

        if(birthdayMusic){


            birthdayMusic.volume=0.4;


            birthdayMusic.play()
            .catch(()=>{

                console.log(
                "Music waiting for user interaction"
                );

            });


        }




        // Fireworks show

        if(fireworksCanvas){


            fireworksCanvas
            .classList
            .add("active");


        }




        createMagicParticles();



        setTimeout(()=>{


            startCelebration();



        },2500);



    });


}




// ==========================================
// MAGIC PARTICLES
// ==========================================


function createMagicParticles(){



    for(let i=0;i<100;i++){



        const particle =
        document.createElement("div");



        particle.className=
        "magic-particle";



        particle.style.left=
        window.innerWidth/2+"px";



        particle.style.top=
        window.innerHeight/2+"px";



        particle.style.background=
        `hsl(${Math.random()*360},100%,60%)`;



        particle.style.setProperty(

            "--x",

            Math.random()*700-350+"px"

        );



        particle.style.setProperty(

            "--y",

            Math.random()*700-350+"px"

        );



        document.body.appendChild(
            particle
        );



        setTimeout(()=>{


            particle.remove();



        },1500);



    }



}



// ==========================================
// GIFT HOVER EFFECT
// ==========================================


if(giftBox){


giftBox.addEventListener(
"mouseenter",
()=>{


if(!giftOpened){


giftBox.style.transform=
"scale(1.05)";


}



});



giftBox.addEventListener(
"mouseleave",
()=>{


if(!giftOpened){


giftBox.style.transform=
"scale(1)";


}



});


}
/*====================================================
        PREMIUM BIRTHDAY SURPRISE V2
              SCRIPT.JS PART 3

        FIREWORKS + CONFETTI + HEARTS
====================================================*/


// ==========================================
// FIREWORKS ENGINE
// ==========================================


let fireworks=[];


let ctx=null;



if(fireworksCanvas){


    const canvas =
    fireworksCanvas;


    canvas.width=
    window.innerWidth;


    canvas.height=
    window.innerHeight;



    ctx=
    canvas.getContext("2d");



    window.addEventListener(
        "resize",
        ()=>{


        canvas.width=
        window.innerWidth;


        canvas.height=
        window.innerHeight;


    });



}




class Firework{


constructor(x,y){


this.particles=[];



for(let i=0;i<60;i++){


this.particles.push({


x:x,

y:y,


angle:
Math.random()*Math.PI*2,


speed:
Math.random()*6+2,


radius:
Math.random()*3+1,


alpha:1,


color:
`hsl(${Math.random()*360},100%,60%)`



});


}


}



update(){


this.particles.forEach(p=>{


p.x +=
Math.cos(p.angle)
*p.speed;



p.y +=
Math.sin(p.angle)
*p.speed;



p.speed*=0.96;



p.alpha-=0.02;



});


}



draw(){


this.particles.forEach(p=>{


ctx.globalAlpha=p.alpha;


ctx.fillStyle=p.color;


ctx.beginPath();


ctx.arc(
p.x,
p.y,
p.radius,
0,
Math.PI*2
);


ctx.fill();


});


}



}




function launchFirework(){


if(!ctx)
return;



fireworks.push(

new Firework(

Math.random()
*window.innerWidth,


Math.random()
*window.innerHeight
*.6

)

);


}




function animateFireworks(){


if(ctx){



ctx.clearRect(

0,
0,
window.innerWidth,
window.innerHeight

);



fireworks.forEach(
(f,index)=>{


f.update();

f.draw();



if(
f.particles.every(
p=>p.alpha<=0
)

){


fireworks.splice(index,1);


}



});


}



requestAnimationFrame(
animateFireworks
);



}



animateFireworks();




// ==========================================
// START CELEBRATION
// ==========================================


function startCelebration(){



if(fireworksCanvas){


fireworksCanvas
.classList
.add("active");


}




for(let i=0;i<20;i++){


setTimeout(()=>{


launchFirework();


},i*300);



}




const confetti =
setInterval(
createConfetti,
120
);



const hearts =
setInterval(
createHeart,
1000
);



setTimeout(()=>{


clearInterval(confetti);


clearInterval(hearts);



},15000);



}




// ==========================================
// CONFETTI
// ==========================================


function createConfetti(){


const piece =
document.createElement("div");



piece.style.position=
"fixed";


piece.style.top=
"-20px";


piece.style.left=
Math.random()*100+"%";



piece.style.width=
"10px";


piece.style.height=
"18px";



piece.style.background=
`hsl(${Math.random()*360},100%,60%)`;



piece.style.zIndex=
"9999";



piece.style.borderRadius=
"3px";



document.body.appendChild(piece);



let y=-20;



const fall =
setInterval(()=>{


y+=5;


piece.style.top=
y+"px";



piece.style.transform=
`rotate(${y*5}deg)`;



if(y>window.innerHeight){


clearInterval(fall);


piece.remove();


}



},16);



}





// ==========================================
// FLOATING HEARTS
// ==========================================


function createHeart(){


const heart =
document.createElement("div");



heart.innerHTML="💖";



heart.style.position=
"fixed";


heart.style.bottom=
"-50px";


heart.style.left=
Math.random()*100+"%";


heart.style.fontSize=
"30px";


heart.style.zIndex=
"9999";



document.body.appendChild(heart);



let bottom=-50;



const move=
setInterval(()=>{


bottom+=2;



heart.style.bottom=
bottom+"px";



heart.style.opacity=
1-(bottom/window.innerHeight);



if(bottom>window.innerHeight){


clearInterval(move);


heart.remove();


}



},20);



}
/*====================================================
            PHASE 4
      BIRTHDAY SECTION CONTROLLER
====================================================*/

// Elements

const birthdaySection =
document.getElementById("birthdaySection");

const celebrateBtn =
document.getElementById("celebrateBtn");

const finalBtn =
document.getElementById("finalSurpriseBtn");

const replayBtn =
document.getElementById("replayBtn");


// =========================================
// SHOW BIRTHDAY PAGE
// =========================================

function showBirthdaySection(){

    if(giftSection){

        giftSection.classList.add("hidden");

    }

    if(birthdaySection){

        birthdaySection.classList.remove("hidden");

        birthdaySection.classList.add("show");

    }

}


// =========================================
// AFTER GIFT OPENS
// =========================================

const oldCelebration = startCelebration;

startCelebration = function(){

    oldCelebration();

    setTimeout(()=>{

        showBirthdaySection();

    },5000);

}


// =========================================
// CELEBRATE BUTTON
// =========================================

if(celebrateBtn){

    celebrateBtn.addEventListener("click",()=>{

        for(let i=0;i<15;i++){

            setTimeout(()=>{

                launchFirework();

            },i*250);

        }

    });

}


// =========================================
// FINAL SURPRISE
// =========================================

if(finalBtn){

    finalBtn.addEventListener("click",()=>{

        alert("🎉 Happy Birthday! Wishing you a life full of happiness, success and love! ❤️");

    });

}


// =========================================
// REPLAY
// =========================================

if(replayBtn){

    replayBtn.addEventListener("click",()=>{

        location.reload();

    });

}
/*====================================================
        PHASE 5
    TYPING LETTER & NAME SYSTEM
====================================================*/

// ==========================================
// ELEMENTS
// ==========================================

const typingMessage =
document.getElementById("typingMessage");

const birthdayPerson =
document.getElementById("birthdayPerson");

const letterName =
document.getElementById("letterName");

const personName =
document.getElementById("personName");


// ==========================================
// CHANGE NAME
// ==========================================

const userName = "Madam Sathvika";

// Change this to the birthday person's name

if(personName)
personName.textContent = userName;

if(birthdayPerson)
birthdayPerson.textContent = userName;

if(letterName)
letterName.textContent = userName;


// ==========================================
// LETTER TEXT
// ==========================================

const letterText =

`Dear ${userName},

Today is a very special day because it celebrates an amazing person.

May your smile always shine brightly,
your dreams become reality,
your heart always stay happy,
and every year become even more beautiful than the last.

Happy Birthday!

❤️`;


// ==========================================
// TYPEWRITER EFFECT
// ==========================================

function typeLetter(){

    if(!typingMessage) return;

    typingMessage.innerHTML="";

    let index=0;

    function typing(){

        if(index < letterText.length){

            const ch = letterText.charAt(index);

            if(ch === "\n"){

                typingMessage.innerHTML += "<br>";

            }else{

                typingMessage.innerHTML += ch;

            }

            index++;

            setTimeout(
                typing,
                40
            );

        }

    }

    typing();

}


// ==========================================
// START TYPING AFTER SECTION OPENS
// ==========================================

const oldShowBirthday = showBirthdaySection;

showBirthdaySection = function(){

    oldShowBirthday();

    setTimeout(()=>{

        typeLetter();

    },800);

};
/*====================================================
        PHASE 6
     GALLERY & BUTTON ANIMATIONS
====================================================*/

// ==========================================
// MEMORY GALLERY
// ==========================================

const memoryCards =
document.querySelectorAll(".memory-card");

let currentCard = 0;

function autoGallery(){

    if(memoryCards.length===0) return;

    memoryCards.forEach(card=>{

        card.classList.remove("active");

    });

    memoryCards[currentCard]
    .classList.add("active");

    currentCard++;

    if(currentCard>=memoryCards.length){

        currentCard=0;

    }

}

setInterval(autoGallery,3000);

autoGallery();


// ==========================================
// PHOTO HOVER EFFECT
// ==========================================

memoryCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform=
        "scale(1.08) rotate(2deg)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform=
        "scale(1) rotate(0deg)";

    });

});


// ==========================================
// CELEBRATE BUTTON
// ==========================================

if(celebrateBtn){

    celebrateBtn.addEventListener("click",()=>{

        celebrateBtn.innerHTML=
        "🎉 Enjoy Your Day! 🎉";

        celebrateBtn.style.transform=
        "scale(1.1)";

        setTimeout(()=>{

            celebrateBtn.style.transform=
            "scale(1)";

        },400);

    });

}


// ==========================================
// FINAL SURPRISE BUTTON
// ==========================================

if(finalBtn){

    finalBtn.addEventListener("click",()=>{

        document.body.style.transition=
        "1s";

        document.body.style.background=
        "linear-gradient(135deg,#ff4e50,#f9d423)";

        alert(
        "💖 Thank you for being such a wonderful person!\n\nHappy Birthday! 🎂🎉"
        );

    });

}/*====================================================
            PHASE 7
      PREMIUM CELEBRATION EFFECTS
====================================================*/

// ==========================================
// MUSIC CONTROL
// ==========================================

const musicButton = document.createElement("button");

musicButton.id = "musicControl";

musicButton.innerHTML = "🎵 Music ON";

musicButton.style.position = "fixed";
musicButton.style.top = "20px";
musicButton.style.right = "20px";
musicButton.style.padding = "12px 20px";
musicButton.style.border = "none";
musicButton.style.borderRadius = "50px";
musicButton.style.background = "#ff4da6";
musicButton.style.color = "#fff";
musicButton.style.cursor = "pointer";
musicButton.style.zIndex = "99999";

document.body.appendChild(musicButton);

let musicPlaying = true;

musicButton.addEventListener("click", () => {

    if (!birthdayMusic) return;

    if (musicPlaying) {

        birthdayMusic.pause();

        musicButton.innerHTML = "🔇 Music OFF";

    } else {

        birthdayMusic.play();

        musicButton.innerHTML = "🎵 Music ON";

    }

    musicPlaying = !musicPlaying;

});


// ==========================================
// GOLDEN SPARKLES
// ==========================================

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.innerHTML = "✨";

    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = "-40px";
    sparkle.style.fontSize = (20 + Math.random() * 20) + "px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "9999";

    document.body.appendChild(sparkle);

    let y = -40;

    const timer = setInterval(() => {

        y += 3;

        sparkle.style.top = y + "px";

        sparkle.style.opacity = 1 - (y / window.innerHeight);

        if (y > window.innerHeight) {

            clearInterval(timer);

            sparkle.remove();

        }

    }, 20);

}

setInterval(createSparkle, 500);


// ==========================================
// CANDLE BLOW EFFECT
// ==========================================

const flames = document.querySelectorAll(".flame");

flames.forEach(flame => {

    flame.addEventListener("click", () => {

        flame.style.opacity = "0";

        flame.style.transform = "scale(0)";

    });

});


// ==========================================
// BACKGROUND COLOR CHANGE
// ==========================================

const colors = [

"#1e1b4b",

"#4c1d95",

"#831843",

"#7c2d12",

"#0f172a"

];

let colorIndex = 0;

setInterval(() => {

    document.body.style.transition = "background 2s";

    document.body.style.background = colors[colorIndex];

    colorIndex++;

    if (colorIndex >= colors.length) {

        colorIndex = 0;

    }

}, 8000);


// ==========================================
// EXTRA FIREWORKS EVERY 10 SECONDS
// ==========================================

setInterval(() => {

    if (typeof launchFirework === "function") {

        for (let i = 0; i < 8; i++) {

            setTimeout(() => {

                launchFirework();

            }, i * 300);

        }

    }

}, 10000);
/*====================================================
            PHASE 8
        GRAND FINALE EFFECTS
====================================================*/

// ==========================================
// DIGITAL CLOCK
// ==========================================

const clock = document.createElement("div");

clock.id = "birthdayClock";

clock.style.position = "fixed";
clock.style.left = "20px";
clock.style.top = "20px";
clock.style.padding = "12px 18px";
clock.style.background = "rgba(255,255,255,.15)";
clock.style.backdropFilter = "blur(12px)";
clock.style.borderRadius = "15px";
clock.style.color = "#fff";
clock.style.fontWeight = "600";
clock.style.zIndex = "99999";

document.body.appendChild(clock);

function updateClock(){

    const now = new Date();

    clock.innerHTML = now.toLocaleTimeString();

}

updateClock();

setInterval(updateClock,1000);


// ==========================================
// FALLING ROSES
// ==========================================

function createRose(){

    const rose = document.createElement("div");

    rose.innerHTML = "🌹";

    rose.style.position="fixed";
    rose.style.left=Math.random()*100+"%";
    rose.style.top="-40px";
    rose.style.fontSize=(20+Math.random()*20)+"px";
    rose.style.pointerEvents="none";
    rose.style.zIndex="9999";

    document.body.appendChild(rose);

    let y=-40;

    const timer=setInterval(()=>{

        y+=3;

        rose.style.top=y+"px";

        rose.style.transform=
        `rotate(${y*3}deg)`;

        rose.style.opacity=
        1-(y/window.innerHeight);

        if(y>window.innerHeight){

            clearInterval(timer);

            rose.remove();

        }

    },20);

}

setInterval(createRose,800);


// ==========================================
// LOVE QUOTES
// ==========================================

const quotes=[

"❤️ Stay Happy ❤️",

"🌟 Dream Big 🌟",

"🎂 Enjoy Every Moment 🎂",

"💖 You Are Amazing 💖",

"🎉 Happy Birthday 🎉"

];

function showQuote(){

    const q=document.createElement("div");

    q.innerHTML=

    quotes[Math.floor(Math.random()*quotes.length)];

    q.style.position="fixed";

    q.style.left="50%";

    q.style.bottom="40px";

    q.style.transform="translateX(-50%)";

    q.style.padding="15px 30px";

    q.style.background="rgba(255,255,255,.15)";

    q.style.backdropFilter="blur(15px)";

    q.style.borderRadius="30px";

    q.style.color="#fff";

    q.style.zIndex="99999";

    document.body.appendChild(q);

    setTimeout(()=>{

        q.remove();

    },3000);

}

setInterval(showQuote,6000);


// ==========================================
// GRAND FINALE
// ==========================================

setTimeout(()=>{

    for(let i=0;i<40;i++){

        setTimeout(()=>{

            if(typeof launchFirework==="function"){

                launchFirework();

            }

        },i*200);

    }

},30000);
/*====================================================
            PHASE 9
      MEMORY SLIDESHOW
====================================================*/

// ==========================================
// MEMORY SLIDER
// ==========================================

const memoryImages = document.querySelectorAll(".memory-card");

let currentMemory = 0;

function showMemory(index){

    memoryImages.forEach((card,i)=>{

        if(i===index){

            card.style.opacity="1";
            card.style.transform="scale(1.05)";
            card.style.zIndex="10";

        }else{

            card.style.opacity=".35";
            card.style.transform="scale(.9)";
            card.style.zIndex="1";

        }

    });

}

if(memoryImages.length>0){

    showMemory(0);

    setInterval(()=>{

        currentMemory++;

        if(currentMemory>=memoryImages.length){

            currentMemory=0;

        }

        showMemory(currentMemory);

    },4000);

}


// ==========================================
// CLICK TO VIEW IMAGE
// ==========================================

memoryImages.forEach(card=>{

    card.addEventListener("click",()=>{

        const img=card.querySelector("img");

        if(!img) return;

        const viewer=document.createElement("div");

        viewer.style.position="fixed";
        viewer.style.left="0";
        viewer.style.top="0";
        viewer.style.width="100%";
        viewer.style.height="100%";
        viewer.style.background="rgba(0,0,0,.9)";
        viewer.style.display="flex";
        viewer.style.justifyContent="center";
        viewer.style.alignItems="center";
        viewer.style.zIndex="999999";

        const image=document.createElement("img");

        image.src=img.src;

        image.style.maxWidth="90%";
        image.style.maxHeight="90%";
        image.style.borderRadius="20px";
        image.style.boxShadow="0 0 40px rgba(255,255,255,.4)";

        viewer.appendChild(image);

        document.body.appendChild(viewer);

        viewer.addEventListener("click",()=>{

            viewer.remove();

        });

    });

});
/*====================================================
            PHASE 10
        PREMIUM INTRO ANIMATION
====================================================*/

// ==========================================
// CREATE INTRO SCREEN
// ==========================================

const intro = document.createElement("div");

intro.id = "introScreen";

intro.innerHTML = `
<div class="intro-content">
    <h1>🎉 Happy Birthday 🎉</h1>
    <h2 id="introName">Someone Special</h2>
    <p>Loading your magical surprise...</p>
</div>
`;

document.body.appendChild(intro);

// ==========================================
// SHOW INTRO
// ==========================================

setTimeout(() => {

    intro.classList.add("show");

}, 300);

// ==========================================
// HIDE INTRO
// ==========================================

setTimeout(() => {

    intro.classList.add("hide");

    setTimeout(() => {

        intro.remove();

    },1000);

},5000);
/*====================================================
            PHASE 11
         VOICE BIRTHDAY WISHES
====================================================*/

const voiceButton = document.createElement("button");

voiceButton.id = "voiceWish";

voiceButton.innerHTML = "🎤 Hear My Wishes";

document.body.appendChild(voiceButton);

voiceButton.addEventListener("click", () => {

    if (!("speechSynthesis" in window)) {

        alert("Speech is not supported in this browser.");

        return;

    }

    const message = new SpeechSynthesisUtterance();

    message.text =
    "Happy Birthday! ra bangaram baga tinni laddu la avvu";

    message.rate = 0.95;

    message.pitch = 1.1;

    message.volume = 1;

    speechSynthesis.cancel();

    speechSynthesis.speak(message);

});
});