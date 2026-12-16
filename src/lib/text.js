// Utilidades de texto: dividir en palabras, normalizar y mezclar listas.

export function tokenize(text) {
  const tokens = [];
  const pattern = /([A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+)|([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ']+)/g;
  let match;
  while ((match = pattern.exec(text))) {
    tokens.push({
      text: match[0],
      word: !!match[1],
    });
  }
  return tokens;
}

export const normalizeWord = (word) => word.toLowerCase().replace(/^'+|'+$/g, (i) => i && '');

export const normalizeForCompare = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zñ0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const shuffle = (list) => {
  const copy = [...list];
  for (let l = copy.length - 1; l > 0; l--) {
    const o = Math.floor(Math.random() * (l + 1));
    [copy[l], copy[o]] = [copy[o], copy[l]];
  }
  return copy;
};

export const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];
