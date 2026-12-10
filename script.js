'use strict';
// Mobile navigation. No frameworks or build tools needed.
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('is-open', !isOpen);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
// Create decorative vector wave lines. SVG remains legible without JavaScript.
const group = document.getElementById('wave-lines');
if (group) {
  const ns = 'http://www.w3.org/2000/svg';
  for (let j = 0; j < 25; j++) {
    let path = '';
    for (let i = 0; i <= 100; i++) {
      const x = 46 + i * 5.25;
      const y = 105 + j * 12.2 + 38 * Math.sin(i / 13 + j * .17) * Math.sin(i / 60 * Math.PI) + 23 * Math.cos(i / 17 + j * .18);
      path += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
    }
    const line = document.createElementNS(ns, 'path');
    line.setAttribute('d', path);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', 'url(#curve)');
    line.setAttribute('stroke-width', j % 4 === 0 ? '1.25' : '.95');
    group.appendChild(line);
  }
}
