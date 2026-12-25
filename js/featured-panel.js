const previewWindow = document.getElementById("fpreview");

const fcLabel = document.querySelector(".fcbar p:nth-child(1)");
const fcDefaultLabel = "FEATURED_DATABASE_V4.2 ";


fcLabel.textContent = fcDefaultLabel;

const SELECTOR = '.fg-items-img';
const fgItemsSELECTOR = '.fg-items';

function getSource(el) {
  const bg = getComputedStyle(el).backgroundImage;
  const match = bg.match(/url\(["']?(.*?)["']?\)/);
  return match ? match[1] : '';
}

document.addEventListener('click', (e) => {
  const fgItems = document.querySelectorAll(fgItemsSELECTOR);
  if (!fgItems) return;

  if (!e.target.closest(fgItemsSELECTOR).classList.contains('isActive')) {
    fgItems.forEach(item => item.classList.remove('isActive'))
  }

  const el = e.target.closest(SELECTOR);
  if (!el) return;

  const src = getSource(el);
  if (!src) return;

  previewWindow.src = src;
  e.target.closest(fgItemsSELECTOR).classList.add('isActive');
  fcLabel.textContent = el.dataset.fitem;
});

