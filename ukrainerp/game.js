'use strict';
const toast = document.querySelector('#toast');
let timeout;
function report(message) {
  clearTimeout(timeout);
  toast.textContent = message;
  timeout = setTimeout(() => { toast.textContent = ''; }, 2600);
}
for (const button of document.querySelectorAll('[data-copy]')) {
  const key = button.dataset.copy;
  const label = {ip:'Адресу сервера',network:'Назву мережі',pass:'Пароль мережі'}[key];
  const text = document.getElementById(key).textContent.trim();
  button.title = 'Скопіювати';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      report(label+' скопійовано');
    } catch {
      window.prompt('Скопіюй вручну',text);
    }
  });
}
const preview = document.querySelector('dialog');
const photo = preview.querySelector('img');
for (const button of document.querySelectorAll('[data-preview]')) {
  button.addEventListener('click', () => {
    const source = button.querySelector('img');
    photo.src = source.src;
    photo.alt = source.alt;
    preview.showModal();
  });
}
preview.addEventListener('click', event => {if(event.target !== photo) preview.close();});
for (const link of document.querySelectorAll('[href^="rage:"]')) {
  link.addEventListener('click', () => {
    if (matchMedia('(pointer: coarse)').matches && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      report('Для гри потрібен ПК з Windows');
    } else report('Якщо гра не відкрилася, скористайся Direct Connect');
  });
}

const step = document.querySelector('#connection');
function revealStep() {
  step.parentElement.classList.add('open');
  step.hidden = false;
  document.querySelectorAll('[aria-controls="connection"]').forEach(el=>el.setAttribute('aria-expanded','true'));
  step.scrollIntoView({block:'start'});
}
document.querySelector('#download-vpn').addEventListener('click',revealStep);
document.querySelector('#installed').addEventListener('click',revealStep);

