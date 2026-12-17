let charactersPromise = null;

export async function getCharacters(limit) {
  if (!charactersPromise) {
    const { hostname } = window.location;

    let endpoint = '/api/characters'; // Producción (dominio propio con CDN de AEM)

    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      endpoint = 'http://127.0.0.1:7676/api/characters'; // Local
    } else if (hostname.endsWith('.aem.page') || hostname.endsWith('.aem.live')) {
      endpoint = 'https://publish-p48457-e2404515.adobeaemcloud.com/api/characters'; // Sandbox / EDS
    }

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