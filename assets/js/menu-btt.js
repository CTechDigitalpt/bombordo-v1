// Back to menu navigation button
const scrollBtn = document.getElementById('scrollToMenuNav');
const menuNav = document.querySelector('.menu-nav');

// Get the position of the menu-nav section
function getMenuNavPosition() {
  return menuNav.offsetTop;
}

window.addEventListener('scroll', function() {
  // Get scroll position and menu nav position
  const scrollPosition = window.scrollY;
  const menuNavTop = getMenuNavPosition();
  const viewportHeight = window.innerHeight;

  // Show button if scrolled more than 100vh from menu-nav section
  if (scrollPosition > menuNavTop + viewportHeight) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

// Scroll to menu navigation when button clicked
scrollBtn.addEventListener('click', function(e) {
  e.preventDefault();
  const menuNavTop = getMenuNavPosition();
  window.scrollTo({
    top: menuNavTop,
    behavior: 'smooth'
  });
});
