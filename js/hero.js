gsap.from(".script",{

opacity:0,

y:80,

duration:1.2,

ease:"power4.out"

});

gsap.from("h1",{

opacity:0,

y:100,

delay:.4,

duration:1.4,

ease:"power4.out"

});

gsap.from(".hero p",{

opacity:0,

y:60,

delay:.8,

duration:1.2

});

gsap.from(".hero-btn",{

opacity:0,

scale:.8,

delay:1.2,

duration:1

});
const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});