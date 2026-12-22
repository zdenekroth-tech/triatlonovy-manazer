# Triatlonový manažer: pravidla pro práci na hře

## Hra
- Hráč je manažer. V závodě určuje jen strategii, závodníka přímo neovládá (styl Motorsport Manager Mobile).
- Závodník se zlepšuje bednami a slučováním výbavy, ne tréninkem.
- Bedny se platí jen herními penězi. Žádné skutečné platby.
- Texty ve hře jsou česky.

## Kód
- Čisté HTML, CSS a JavaScript, bez sestavení a bez závislostí. Hra se musí spustit otevřením `index.html`.
- Skripty jsou obyčejné (ne moduly) a sdílejí globální jména. Pořadí v `index.html` je důležité.
- `js/core.js`: pravidla, ekonomika a simulace závodu, bez DOM. Vyvážení hry se ladí tady.
- `js/ui.js`: stav, obrazovky, bedny, ovládání závodu.
- `js/scene.js`: boční pohled a postavy. `js/map.js`: mapy tratí. `js/czechman.js`: mapy Czechmana.
- `js/main.js`: herní smyčka a start.
- Uložená hra je v localStorage pod `tri-manager-1`. Při změně tvaru dat zvyš `v` a doplň převod v `migrate`, ať hráči nepřijdou o postup.

## Postup
- Jedna změna = jedna větev a jeden pull request. Přímo do `main` se neposílá.
- Před odesláním spusť `node --test tests/core.test.js` a projdi závod v prohlížeči.
