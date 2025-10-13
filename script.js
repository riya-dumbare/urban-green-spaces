// Toggle menu for smaller screens
document.querySelector('#toggler').addEventListener('change', () => {
  const nav = document.querySelector('.navbar');
  if (document.querySelector('#toggler').checked) {
    nav.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)';
  } else {
    nav.style.clipPath = 'polygon(0 0, 100% 0, 100% 0, 0 0)';
  }
});
