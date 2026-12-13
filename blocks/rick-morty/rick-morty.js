const API_PATH = '/api/rick-morty';

function getApiUrl() {
  // During local development, the EDS site and
  // Edge Function run on different ports.
  if (window.location.hostname === 'localhost') {
    return 'http://127.0.0.1:7676/api/rick-morty';
  }

  // Once deployed, both are behind the same domain.
  return API_PATH;
}

function createCharacterCard(character) {
  const card = document.createElement('article');
  card.className = 'rick-morty-card';

  card.innerHTML = `
    <img
      src="${character.image}"
      alt="${character.name}"
      class="rick-morty-card__image"
    />

    <div class="rick-morty-card__content">
      <h2>${character.name}</h2>
      <p><strong>Species:</strong> ${character.species}</p>
      <p><strong>Status:</strong> ${character.status}</p>
      <p><strong>Origin:</strong> ${character.origin.name}</p>
    </div>
  `;

  return card;
}

function showLoading(block) {
  block.innerHTML = '<p>Loading characters...</p>';
}

function showError(block, message) {
  block.innerHTML = `
    <p class="rick-morty-error">
      Error loading Rick & Morty characters:
      ${message}
    </p>
  `;
}

function renderCharacters(block, characters) {
  block.innerHTML = '';

  const grid = document.createElement('div');
  grid.className = 'rick-morty-grid';

  characters.forEach((character) => {
    grid.append(createCharacterCard(character));
  });

  block.append(grid);
}

export default async function decorate(block) {
  showLoading(block);

  try {
    const response = await fetch(getApiUrl());

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    renderCharacters(block, data.results);
  } catch (error) {
    console.error('Rick & Morty API error:', error);

    showError(
      block,
      'Unable to load characters.'
    );
  }
}