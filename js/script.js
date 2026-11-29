// bronnen:
// dialog: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
// tabs: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
// keydown: https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event

// menu
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
const menuClose = document.querySelector('.menu-close');

menuButton.addEventListener('click', function () {
  menu.showModal();
  menuButton.setAttribute('aria-expanded', 'true');
});

menuClose.addEventListener('click', function () {
  menu.close();
});

menu.addEventListener('click', function (event) {
  if (event.target === menu) {
    menu.close();
  }
});

menu.addEventListener('close', function () {
  menuButton.setAttribute('aria-expanded', 'false');
});

