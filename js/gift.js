const bubu = document.getElementById("bubuGift");
const giftMessage = document.getElementById("giftMessage");
const hearts = document.getElementById("heartContainer");

bubu.addEventListener("click", () => {

    // Jump animation
    bubu.classList.add("bubu-jump");

    // Change to hug image
    setTimeout(() => {

        bubu.src = "images/bubu/hug.png";

    }, 250);

    // Floating hearts
  

     const rect = bubu.getBoundingClientRect();

for(let i=0;i<35;i++){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=(rect.left + rect.width/2)+"px";

    heart.style.top=(rect.top + rect.height/2)+"px";

    heart.style.setProperty(
        "--moveX",
        (Math.random()*250-125)+"px"
    );

    heart.style.animationDelay=(Math.random()*0.5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },2500);

}
    

    // Show birthday message
    setTimeout(()=>{

        giftMessage.style.display="block";

        giftMessage.scrollIntoView({

            behavior:"smooth"

        });

    },1200);

});


const message="Happy Birthday My Forever ❤️";

let i=0;

function typeWriter(){

    if(i<message.length){

        document.getElementById("typewriter").innerHTML+=message.charAt(i);

        i++;

        setTimeout(typeWriter,90);

    }

}

typeWriter();

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="final-heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=
        (6+Math.random()*5)+"s";

    document
        .querySelector(".final-section")
        .appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },11000);

},350);

document
.getElementById("restartBtn")
.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});