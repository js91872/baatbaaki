const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('#nav-links');
const groups=[...document.querySelectorAll('.nav-group')];

toggle?.addEventListener('click',()=>{
  const open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  links.classList.toggle('is-open',open);
  if(!open)groups.forEach(group=>group.open=false);
});

groups.forEach(group=>group.addEventListener('toggle',()=>{
  if(group.open)groups.filter(other=>other!==group).forEach(other=>other.open=false);
}));

document.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  groups.forEach(group=>group.open=false);
  if(toggle?.getAttribute('aria-expanded')==='true'){
    toggle.setAttribute('aria-expanded','false');
    links.classList.remove('is-open');
    toggle.focus();
  }
});

document.addEventListener('click',event=>{
  if(event.target.closest('.site-nav'))return;
  groups.forEach(group=>group.open=false);
  toggle?.setAttribute('aria-expanded','false');
  links?.classList.remove('is-open');
});
