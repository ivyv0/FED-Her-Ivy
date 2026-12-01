// bronnen:
// dialog: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
// scrollIntoView: https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView

// Menu
const menu = document.querySelector("dialog");
const openKnop = document.querySelector("body > header button:last-of-type");
const sluitKnop = document.querySelector("dialog button");

// Luisteren naar kliks
openKnop.onclick = openMenu;
sluitKnop.onclick = sluitMenu;

// Menu openen
function openMenu() {
  menu.showModal();
}

// Menu sluiten
function sluitMenu() {
  menu.close();
}

// Buiten het menu klikken
menu.onclick = function(event) {
  if (event.target === menu) {
    menu.close();
  }
};

// video stand atlantic pauzeren
const video = document.querySelector('aside video');
const videoKnop = document.querySelector('aside button');

if (video) {
  videoKnop.addEventListener('click', function () {
    if (video.paused) {
      video.play();
      videoKnop.textContent = '❚❚';
    } else {
      video.pause();
      videoKnop.textContent = '▶';
    }
  });
}
