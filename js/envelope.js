const openLetterButton = document.getElementById("openLetter");
const letterSection = document.querySelector(".letter-section");
const envelope = document.querySelector(".envelope");
const typedText = document.getElementById("typed-text");
const letterContent = document.querySelector(".letter-content");

if (openLetterButton && letterSection) {
  openLetterButton.addEventListener("click", () => {
    letterSection.scrollIntoView({ behavior: "smooth", block: "center" });

    setTimeout(() => {
      if (envelope) envelope.classList.add("open");
    }, 700);
  });
}

if (envelope && typedText && letterContent) {
  const message = `Happy Birthday, My Love ❤️

Every day with you feels like a blessing.

Thank you for filling my life with laughter,
kindness, warmth, and unconditional love.

You make ordinary moments feel magical.

I still smile when I remember our first conversations,
our first memories, and the beautiful journey that brought us here.

Today is your day,
but somehow I feel like I'm the lucky one,
because I get to celebrate the most amazing person in my life.

I promise to keep choosing you,
to stand beside you,
and to make countless more memories together.

Happy Birthday, My Forever. ❤️

Love,
Khushi`;

  let index = 0;
  let started = false;

  function typeLetter() {
    if (index >= message.length) return;

    typedText.textContent += message.charAt(index);
    index += 1;
    setTimeout(typeLetter, 28);
  }

  envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");
    letterContent.style.opacity = "1";
    letterContent.style.transform = "translateY(0)";

    if (!started) {
      started = true;
      setTimeout(typeLetter, 800);
    }
  });
}