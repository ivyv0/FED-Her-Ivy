// bronnen:
// dialog: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
// scrollIntoView: https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView

// menu
const menu = document.querySelector('dialog');
const openKnop = document.querySelector('body > header button:last-of-type');
const sluitKnop = document.querySelector('dialog button');

openKnop.addEventListener('click', function () {
  menu.showModal();
});

sluitKnop.addEventListener('click', function () {
  menu.close();
});

// klik naast het menu = dicht
menu.addEventListener('click', function (event) {
  if (event.target === menu) {
    menu.close();
  }
});

// knop in de hero scrolt naar het programma
const programmaKnop = document.querySelector('main > section:first-child > button');
const programma = document.querySelector('main > section:nth-of-type(2)');

if (programmaKnop) {
  programmaKnop.addEventListener('click', function () {
    programma.scrollIntoView();
  });
}

// just announced / next up
const tabKnoppen = document.querySelectorAll('main > section:nth-of-type(2) > p > button');
const lijsten = document.querySelectorAll('main > section:nth-of-type(2) > ul');

tabKnoppen.forEach(function (knop, nummer) {
  knop.addEventListener('click', function () {
    tabKnoppen.forEach(function (andereKnop, i) {
      andereKnop.setAttribute('aria-pressed', i === nummer);
      lijsten[i].hidden = i !== nummer;
    });
  });
});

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
