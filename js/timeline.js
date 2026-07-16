const cards = gsap.utils.toArray(".timeline-card");

cards.forEach((card) => {
  card.style.opacity = "1";
  card.style.transform = "none";
});

if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  cards.forEach((card) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%"
      },
      opacity: 0,
      y: 80,
      duration: 1,
      ease: "power3.out"
    });
  });
}