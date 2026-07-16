
const popup=document.querySelector(".reason-popup");
const popupText=document.getElementById("reasonText");
const closeBtn=document.querySelector(".close-popup");
let initialized=false;

function setPopupVisible(visible){
  if(!popup) return;
  popup.style.opacity=visible?"1":"0";
  popup.style.visibility=visible?"visible":"hidden";
  popup.style.pointerEvents=visible?"auto":"none";
  popup.style.display="flex";
  popup.classList.toggle("show", visible);
  popup.setAttribute("aria-hidden", visible?"false":"true");
}

function openPopup(text){
  if(!popup || !popupText) return;
  popupText.innerHTML="";
  const message=document.createElement("div");
  message.textContent=text || "";
  popupText.appendChild(message);
  setPopupVisible(true);
}

function closePopup(){
  setPopupVisible(false);
}

function initPopup(){
  if(initialized) return;
  initialized=true;

  document.addEventListener("click", (event)=>{
    const card=event.target.closest(".reason-card");
    if(!card) return;

    event.preventDefault();
    event.stopPropagation();
    openPopup(card.dataset.text || card.textContent.trim());
  });

  if(closeBtn){
    closeBtn.addEventListener("click", (event)=>{
      event.preventDefault();
      event.stopPropagation();
      closePopup();
    });
  }

  if(popup){
    popup.addEventListener("click", (event)=>{
      if(event.target===popup){
        closePopup();
      }
    });
  }

  document.querySelectorAll(".reason-card").forEach((card)=>{
    card.style.opacity="1";
    card.style.transform="none";
  });
}

if(document.readyState === "loading"){
  document.addEventListener("DOMContentLoaded", initPopup, {once:true});
} else {
  initPopup();
}

window.addEventListener("load", initPopup);