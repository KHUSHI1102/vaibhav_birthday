const letterPopup = document.querySelector(".letter-popup");
const letterTitle = document.getElementById("letterTitle");
const letterMessage = document.getElementById("letterMessage");

document.querySelectorAll(".letter-card").forEach(card => {

    card.addEventListener("click", () => {

        letterTitle.textContent = card.dataset.title;
        letterMessage.textContent = card.dataset.message;

        letterPopup.classList.add("show");

    });

});

document.querySelector(".close-letter").onclick = () => {

    letterPopup.classList.remove("show");

};

letterPopup.addEventListener("click", (e) => {

    if (e.target === letterPopup) {

        letterPopup.classList.remove("show");

    }

});