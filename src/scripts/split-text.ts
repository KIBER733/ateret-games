// Розбиває текст елемента на слова (і за потреби літери) у span'и, зберігаючи вкладені теги (посилання, <br>)
export const splitText = (el: Element, letters = false) => {
  const units: HTMLElement[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    node.data.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) return frag.append(part);
      const word = document.createElement('span');
      word.className = 'split-word';
      if (letters) {
        [...part].forEach((ch) => {
          const letter = document.createElement('span');
          letter.className = 'split-char';
          letter.textContent = ch;
          word.append(letter);
          units.push(letter);
        });
      } else {
        word.textContent = part;
        units.push(word);
      }
      frag.append(word);
    });
    node.replaceWith(frag);
  });
  return units;
};
