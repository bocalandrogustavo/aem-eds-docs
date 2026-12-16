let charactersPromise = null;

export async function getCharacters(limit) {
  if (!charactersPromise) {
    const isLocal = window.location.hostname === 'localhost';
    const endpoint = isLocal
      ? 'http://127.0.0.1:7676/api/characters'
      : '/api/characters';

    charactersPromise = fetch(endpoint)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .catch((err) => {
        // Si falla, limpiamos la caché para permitir reintentos
        charactersPromise = null;
        console.error('Error fetching Rick & Morty API:', err);
        return [];
      });
  }

  const characters = await charactersPromise;
  const max = Number(limit);
  return max > 0 ? characters.slice(0, max) : characters;
}