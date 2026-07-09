# Civic Requests Dashboard

## Zadanie rekrutacyjne

Twoim zadaniem jest zbudowanie uproszczonego panelu dashboardu dla urzednika, sluzacego do obslugi splywajacych wnioskow obywatelskich, na przyklad o wydanie dokumentu albo zgloszenie awarii. Aplikacja ma charakter back-office i powinna sprawnie przetwarzac dane, ktore zmieniaja sie w czasie rzeczywistym.

Nie ma jeszcze gotowego srodowiska backendowego, ale architektura zostala zaplanowana w podejsciu API-First. Warstwa sieciowa w tej aplikacji korzysta z Mock API przygotowanego na podstawie dostarczonego kontraktu OpenAPI.

## Zakres przygotowanego projektu

- pusty scaffold aplikacji frontendowej w Angular 22,
- frontend pozostawiony do implementacji,
- Mock API zgodne z kontraktem `/api/v1/todos`,
- konfiguracja proxy z Angular dev server do mock backendu.

## Stack technologiczny

- Angular 22 standalone application,
- TypeScript 6,
- SCSS,
- Mock API w Node.js, bez dodatkowego frameworka backendowego.

Angular 22 oczekuje Node `^22.22.3`, `^24.15.0` albo `>=26.0.0`. Projekt byl tworzony lokalnie na Node `25.9.0`, dlatego npm moze wyswietlac ostrzezenia `EBADENGINE`. Do czystego uruchomienia najlepiej uzyc Node 24 LTS albo Node 26+.

## Instalacja

```bash
npm install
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

## Build

```bash
npm run build
```
