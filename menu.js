(() => {
  'use strict';
  const games = [
    { id: 'gifts', title: 'Подаркопад', kicker: 'Лови момент', description: 'Поймай подарки в корзинку. Только не перепутай сюрпризы!', art: 'paper-art-gifts', href: 'https://maxim-prog292.github.io/podarkopad/', accent: '#b34c40' },
    { id: 'snowballs', title: 'Снежки', kicker: 'Попади в цель', description: 'Один ловкий взмах. И подарки снова на земле!', art: 'paper-art-snowballs', href: 'https://maxim-prog292.github.io/snowballs/', accent: '#427a85' },
    { id: 'snowmen', title: 'Жаркая зима', kicker: 'Спаси снеговиков', description: 'Заморозь снеговиков, пока они не превратились в лужицы.', art: 'paper-art-snowman', href: 'https://maxim-prog292.github.io/Hot-Winter/', accent: '#b34c40' },
    { id: 'quiz', title: 'Викторина', kicker: 'Открой удивительное', description: 'Вопросы, истории и маленькие открытия о большом празднике.', art: 'paper-art-quiz', href: 'https://maxim-prog292.github.io/Quiz/', accent: '#ac8240' },
    { id: 'tree', title: 'Собери Елочку', kicker: 'Сложи зимнее чудо', description: 'Собери ёлку, укрась по открытке и зажги огоньки.', art: 'paper-art-tree', href: 'https://maxim-prog292.github.io/Assemble-the-Christmas-tree/', accent: '#397568' },
    { id: 'forest', title: 'Почисти лес', kicker: 'Убери снежную пелену', description: 'Проведи ладошкой по снегу и открой спрятанную картинку.', art: 'paper-art-frost', href: 'https://maxim-prog292.github.io/cleaning-the-snow/', accent: '#427a85' }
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
