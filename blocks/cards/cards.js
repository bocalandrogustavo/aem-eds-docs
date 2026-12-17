import { createOptimizedPicture, readBlockConfig } from '../../scripts/aem.js';
import { getCharacters } from '../../scripts/rick-morty-api.js';

export default async function decorate(block) {
  const isApi = block.classList.contains('api');

  if (isApi) {
    const config = readBlockConfig(block);
    const characters = await getCharacters(config.limit);

    block.innerHTML = '';
    characters.forEach((char) => {
      const row = document.createElement('div');
      row.innerHTML = `
        <div><picture><img src="${char.image}" alt="${char.name}" loading="lazy"></picture></div>
        <div>
          <p><strong>${char.name}</strong></p>
          <p>${char.species} • ${char.status}</p>
        </div>
      `;
      block.append(row);
    });
  }

  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'cards-card-image';
      } else {
        div.className = 'cards-card-body';
      }
    });
    ul.append(li);
  });

  if (!isApi) {
    ul.querySelectorAll('picture > img').forEach((img) => {
      img.closest('picture').replaceWith(
        createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]),
      );
    });
  }

  block.replaceChildren(ul);

  if (block.classList.contains('circle')) {
    const items = [...ul.children];
    const total = items.length;
    const stepAngle = 360 / total;
    let step = 0;

    items.forEach((li, index) => {
      li.style.setProperty('--card-angle', `${-90 + index * stepAngle}deg`);
    });

    const updateActive = () => {
      const activeIndex = step % total;
      items.forEach((li, idx) => {
        li.classList.toggle('active', idx === activeIndex);
      });
      ul.style.setProperty('--orbit-angle', `${-step * stepAngle}deg`);
    };

    ul.addEventListener('click', (e) => {
      const clickedCard = e.target.closest('li');
      if (clickedCard && clickedCard.classList.contains('active')) {
        step += 1;
        updateActive();
      }
    });

    updateActive();
  }
}