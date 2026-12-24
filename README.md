# nash-rod

Код сайта семейного древа. Личных данных здесь нет: имена, истории и снимки лежат в закрытой схеме `rod` и закрытом хранилище Supabase и отдаются только после входа по семейному паролю.

- `index.html`, `app.js`, `edit.js`, `door.js` (вход по личным ссылкам), `style.css`: сайт
- `scene.src.js`: исходник `scene.js` (three.js, сборка esbuild)
- `server/schema.sql`, `server/core.ts`, `server/index.ts`: база и функция `rod`
