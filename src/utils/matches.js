// "Lopez" encuentra a "López": sin mayúsculas ni tildes
function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

// ¿Alguno de los textos contiene lo buscado? Los que falten se ignoran
export function matches(search, ...texts) {
  const wanted = normalize(search.trim());

  return texts.some((text) => text && normalize(text).includes(wanted));
}
