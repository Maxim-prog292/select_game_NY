(() => {
  'use strict';
  const games = [
    { id: 'gifts', title: 'Подаркопад', kicker: 'Лови момент', description: 'Поймай подарки в корзинку. Только не перепутай сюрпризы!', art: 'paper-art-gifts', href: '../podarkopad-main/index.html?ui=velvet-v3', accent: '#b34c40' },
    { id: 'snowballs', title: 'Снежки', kicker: 'Попади в цель', description: 'Один ловкий взмах. И подарки снова на земле!', art: 'paper-art-snowballs', href: '../snowballs-main/index.html?edition=paper-v5&ui=velvet-v3', accent: '#427a85' },
    { id: 'snowmen', title: 'Жаркая зима', kicker: 'Спаси снеговиков', description: 'Заморозь снеговиков, пока они не превратились в лужицы.', art: 'paper-art-snowman', href: '../Hot-Winter-main/index.html?edition=paper-v1&ui=velvet-v3', accent: '#b34c40' },
    { id: 'quiz', title: 'Викторина', kicker: 'Открой удивительное', description: 'Вопросы, истории и маленькие открытия о большом празднике.', art: 'paper-art-quiz', href: '../Quiz-main/index.html?edition=paper-v2&ui=velvet-v3', accent: '#ac8240' },
    { id: 'tree', title: 'Собери Елочку', kicker: 'Сложи зимнее чудо', description: 'Собери ёлку, укрась по открытке и зажги огоньки.', art: 'paper-art-tree', href: '../Assemble-the-Christmas-tree-main/index.html?edition=paper-v4&ui=velvet-v3', accent: '#397568' },
    { id: 'forest', title: 'Почисти лес', kicker: 'Убери снежную пелену', description: 'Проведи ладошкой по снегу и открой спрятанную картинку.', art: 'paper-art-frost', href: '../cleaning-the-snow-main/index.html?edition=paper-v1&ui=velvet-v3', accent: '#427a85' }
  ];
  window.PaperUI.renderGameCards(document.getElementById('games'), games);

  // A small, deterministic set of paper flecks; no timers creating new elements.
  const snowfall = document.querySelector('.snowfall');
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 22; i++) {
    const dot = document.createElement('span');
    dot.className = 'snow-dot';
    dot.style.setProperty('--left', ((i * 47) % 101) + '%');
    dot.style.setProperty('--size', (2 + i % 4) + 'px');
    dot.style.setProperty('--duration', (16 + i % 9) + 's');
    dot.style.setProperty('--delay', (-i * 1.7) + 's');
    fragment.append(dot);
  }
  snowfall.append(fragment);
})();
