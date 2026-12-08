const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reduceMotion.matches) {
  const reveals = document.querySelectorAll('[data-reveal]:not([data-entrance])');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('awaiting-reveal');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  for (const element of reveals) {
    const bounds = element.getBoundingClientRect();
    if (bounds.top >= window.innerHeight) element.classList.add('awaiting-reveal');
    revealObserver.observe(element);
  }
}

const animationElements = document.querySelectorAll('[data-animation]');

if (animationElements.length) {
  const players = new WeakMap();
  const animationObserver = new IntersectionObserver(async (entries) => {
    for (const { target, isIntersecting } of entries) {
      let player = players.get(target);
      if (isIntersecting && !player) {
        player = import('lottie-web/build/player/lottie_light.js').then(({ default: lottie }) =>
          lottie.loadAnimation({
            container: target,
            path: target.dataset.animation,
            renderer: 'svg',
            rendererSettings: { preserveAspectRatio: 'xMidYMid slice' },
            loop: true,
            autoplay: false,
          })
        );
        players.set(target, player);
      }

      if (!player) continue;
      const animation = await player;
      if (isIntersecting && !reduceMotion.matches) animation.play();
      else animation.pause();
    }
  });

  for (const element of animationElements) animationObserver.observe(element);
}
