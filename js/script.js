// bronnen:
// dialog: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog
// tabs: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
// keydown: https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event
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

menu.addEventListener('click', function (event) {
  if (event.target === menu) {
    menu.close();
  }
});

// links naar een plek op de pagina (er zijn geen id's)
function springNaar(linkSelector, doelSelector) {
  const link = document.querySelector(linkSelector);
  const doel = document.querySelector(doelSelector);
  if (!link || !doel) return;

  link.addEventListener('click', function (event) {
    event.preventDefault();
    doel.scrollIntoView();
    doel.focus({ preventScroll: true });
  });
}

springNaar('body > a:first-child', 'main');
springNaar('main > section:first-child > a', 'main > section:nth-of-type(2)');

// tabs (just announced / next up)
const tabs = document.querySelectorAll('main > section:nth-of-type(2) > p > button');
const panels = document.querySelectorAll('main > section:nth-of-type(2) > section');

function selectTab(newTab) {
  tabs.forEach(function (tab, index) {
    const isSelected = tab === newTab;

    tab.setAttribute('aria-selected', isSelected);
    tab.tabIndex = isSelected ? 0 : -1;
    panels[index].hidden = !isSelected;
  });
  newTab.focus();
}

tabs.forEach(function (tab, index) {
  tab.addEventListener('click', function () {
    selectTab(tab);
  });

  tab.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight') {
      selectTab(tabs[(index + 1) % tabs.length]);
    } else if (event.key === 'ArrowLeft') {
      selectTab(tabs[(index - 1 + tabs.length) % tabs.length]);
    }
  });
});

// video bij stand atlantic
const video = document.querySelector('aside video');
const videoKnop = document.querySelector('aside button');

if (video) {
  videoKnop.addEventListener('click', function () {
    if (video.paused) {
      video.play();
      videoKnop.textContent = '❚❚';
      videoKnop.setAttribute('aria-label', 'Pauzeer video');
    } else {
      video.pause();
      videoKnop.textContent = '▶';
      videoKnop.setAttribute('aria-label', 'Speel video af');
    }
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
    videoKnop.textContent = '▶';
    videoKnop.setAttribute('aria-label', 'Speel video af');
  }
}
