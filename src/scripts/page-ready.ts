// Запуск анімацій появи: на першому візиті — коли прелоадер починає зникати, інакше одразу
export const onPageReady = (cb: () => void) => {
  const waiting = document.querySelector('.preloader') && !document.documentElement.hasAttribute('data-preloaded');
  if (waiting) document.addEventListener('preloader:done', cb, { once: true });
  else cb();
};
