# concert-repertoire-ui
# Крутая Афиша

## Сайт
https://pernatbly.github.io/concert-repertoire-ui/

## Сервер

```bash
docker run -p 8000:8000 ghcr.io/pernatbly/concert-repertoire-server:latest
```
## Если порт 8000 занят:
```bash
docker run -p 8001:8000 ghcr.io/pernatbly/concert-repertoire-server:latest
```
## Запуск интерфейса локально:
```bash
git clone https://github.com/pernatbly/concert-repertoire-ui.git
cd concert-repertoire-ui
npm install
npm run dev
```
## Открыть: 
```bash
http://localhost:5173
```
