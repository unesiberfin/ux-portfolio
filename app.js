const dialog = document.querySelector('#project-dialog');
const dialogBody = document.querySelector('#dialog-body');
const imageDialog = document.querySelector('#image-dialog');
const imagePreview = document.querySelector('#image-preview');
let imageReturnFocus;
function syncDialogLock() {
  document.body.classList.toggle('dialog-open', dialog.open || imageDialog.open);
}
let returnFocus;
for (const button of document.querySelectorAll('[data-project]')) {
  button.addEventListener('click', () => {
    returnFocus = button;
    const key = button.dataset.project;
    dialogBody.replaceChildren(document.querySelector(`#${key}-notes`).content.cloneNode(true));
    const categories = {workbench:'PROJECT NOTES / PROTOTYPING',lap:'PROJECT NOTES / MACOS APP DESIGN'};
    document.querySelector('#dialog-category').textContent = categories[key];
    dialog.showModal();
    dialog.scrollTop = 0;
    syncDialogLock();
  });
}
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog && (event.clientX < dialog.getBoundingClientRect().left || event.clientX > dialog.getBoundingClientRect().right)) dialog.close(); });
dialog.addEventListener('close', () => { syncDialogLock(); returnFocus?.focus({preventScroll:true}); });
const copyButton = document.querySelector('#copy-email');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('berfinunesi@gmail.com');
    copyButton.textContent = 'Email copied ✓';
    document.querySelector('#copy-status').textContent = 'Email address copied to clipboard.';
    setTimeout(() => { copyButton.innerHTML = 'Copy email <span aria-hidden="true">+</span>'; }, 3000);
  } catch {
    document.querySelector('#copy-status').textContent = 'Select the email address above to copy it, or use the email link.';
    copyButton.textContent = 'Use email link above';
  }
});
function updateTime() {
  document.querySelector('.local-time').textContent = new Intl.DateTimeFormat('en-CA', {hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Toronto'}).format(new Date());
}
updateTime(); setInterval(updateTime, 60000);
// Each large section settles at its bottom before the next layer slides over it.
const panels = [...document.querySelectorAll('.panel')];
function sizeStack() {
  for (const panel of panels) panel.style.setProperty('--stack-top', `${Math.min(72, window.innerHeight - panel.offsetHeight)}px`);
}
new ResizeObserver(sizeStack).observe(document.querySelector('main'));
window.addEventListener('resize', sizeStack, {passive:true});
document.fonts.ready.then(sizeStack);
sizeStack();
const navigation = document.querySelectorAll('nav a');
const sections = [document.querySelector('#lap'),document.querySelector('#workbench'),document.querySelector('#about'),document.querySelector('#contact')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    const section = ['lap','workbench'].includes(entry.target.id) ? 'work' : entry.target.id;
    for(const link of navigation) { if(link.hash === `#${section}`) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); }
  }
},{rootMargin:'-20% 0px -45% 0px'});
sections.forEach(section => observer.observe(section));

// Delegation also handles image buttons cloned into the project dialog.
document.addEventListener('click', event => {
  const button = event.target.closest('[data-image]');
  if (!button) return;
  imageReturnFocus = button;
  imagePreview.src = button.dataset.image;
  imagePreview.alt = button.querySelector('img').alt;
  document.querySelector('#image-title').textContent = button.dataset.imageTitle;
  imageDialog.showModal();
  imageDialog.scrollTop = 0;
  syncDialogLock();
});
document.querySelector('.image-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => {
  if (event.target !== imageDialog) return;
  const bounds = imageDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) imageDialog.close();
});
imageDialog.addEventListener('close', () => {
  syncDialogLock();
  imageReturnFocus?.focus({preventScroll:true});
});
