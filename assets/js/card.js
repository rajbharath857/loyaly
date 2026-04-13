gsap.from(".content-box > *", {
  x: 120,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".behavision-section",
    start: "top 70%",
    once: true
  }
});
