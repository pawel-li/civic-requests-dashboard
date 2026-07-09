# Civic Requests Dashboard

## Zadanie rekrutacyjne

Twoim zadaniem jest zbudowanie uproszczonego panelu dashboardu dla urzednika, sluzacego do obslugi splywajacych wnioskow obywatelskich, na przyklad o wydanie dokumentu albo zgloszenie awarii. Aplikacja ma charakter back-office i powinna sprawnie przetwarzac dane, ktore zmieniaja sie w czasie rzeczywistym.

Nie ma jeszcze gotowego srodowiska backendowego, ale architektura zostala zaplanowana w podejsciu API-First. Warstwa sieciowa w tej aplikacji korzysta z Mock API przygotowanego na podstawie dostarczonego kontraktu OpenAPI.

## Zakres implementacji

- aplikacja frontendowa w Angular 22,
- prosty dashboard do przegladania wnioskow obywatelskich,
- wyszukiwanie zadan po tytule,
- zmiana statusu zadania,
- usuwanie zadania,
- Mock API zgodne z kontraktem `/api/v1/todos`,
- testy e2e w Playwright,
- testy jednostkowe w Vitest przez Angular CLI.

## Stack technologiczny

- Angular 22 standalone application,
- TypeScript 6,
- SCSS,
- Playwright Test,
- Mock API w Node.js, bez dodatkowego frameworka backendowego.

Angular 22 oczekuje Node `^22.22.3`, `^24.15.0` albo `>=26.0.0`. Projekt byl tworzony lokalnie na Node `25.9.0`, dlatego npm moze wyswietlac ostrzezenia `EBADENGINE`. Do czystego uruchomienia najlepiej uzyc Node 24 LTS albo Node 26+.

## Instalacja

```bash
npm install
```

Jednorazowo zainstaluj przegladarki Playwright:

```bash
npx playwright install
```

## Uruchomienie lokalne

W pierwszym terminalu uruchom Mock API:

```bash
npm run start:api
```

W drugim terminalu uruchom frontend z proxy do API:

```bash
npm start
```

Aplikacja bedzie dostepna pod adresem `http://localhost:4200`.

## Mock API

Base URL: `http://localhost:3000/api/v1`

Angular dev server przekierowuje zapytania `/api/v1` do mock backendu przez [proxy.conf.json](proxy.conf.json).

Zaimplementowane endpointy:

- `GET /todos?search=...` - pobiera liste zadan z opcjonalnym wyszukiwaniem po tytule,
- `PUT /todos/{id}` - aktualizuje tytul albo status zadania,
- `DELETE /todos/{id}` - usuwa zadanie i zwraca `404`, jesli zadanie juz nie istnieje.

Mock API trzyma dane w pamieci procesu i okresowo dodaje nowe zadanie, aby zasymulowac zmieniajaca sie kolejke wnioskow.

## Testy

Testy jednostkowe:

```bash
npm test -- --watch=false
```

Testy e2e:

```bash
npm run test:e2e
```

Playwright automatycznie uruchamia Mock API oraz Angular dev server na czas testow e2e.

## Build

```bash
npm run build
```
