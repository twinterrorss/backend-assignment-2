# Cyber Win

Cyber Win is a match schedule planner where users save matches they want to watch, add notes, and edit or delete them.

## Team

- Alikhan Seitmukhambetov (leader)
- Mubarak Bolat
- Maxim Tselishchev

## Install and run

You need Node.js 20.11 or newer.

```bash
cd server
npm ci
npm run dev
```

The server runs on port 3000 by default. Set the `PORT` environment variable to use another port.

Open http://localhost:3000 to see the client. Use `npm start` to run the server without watching files.

The data is stored in memory, so it returns to the initial list after every restart.

## Endpoints

| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/matches` | none | 200 | 400, 500 |
| GET | `/api/matches/:id` | none | 200 | 400, 404, 500 |
| POST | `/api/matches` | `match`, `sport`, `time`, `note` | 201 | 400, 500 |
| PUT | `/api/matches/:id` | `match`, `sport`, `time`, `note` | 200 | 400, 404, 500 |
| DELETE | `/api/matches/:id` | none | 204 | 400, 404, 500 |

`match`, `sport` and `time` are required strings. `note` is an optional string.

The list route accepts these query parameters:

- `search` finds matches by team name
- `sport` returns matches of one sport
- `limit` sets the maximum number of matches

Every error has the same format:

```json
{ "message": "Match not found" }
```

## Folder structure

```text
client/             the frontend in HTML, CSS and JavaScript
server/
  src/
    app.js          builds the Express app and exports it
    server.js       starts the app with app.listen
    routes/         connects URLs to controllers
    controllers/    reads requests and sends responses
    models/         stores the matches array and the functions that use it
    middleware/     logger, validation, 404 and error handlers
```

## Example request

```bash
curl http://localhost:3000/api/matches/1
```

Response:

```json
{
  "id": 1,
  "match": "Arsenal vs Chelsea",
  "sport": "Football",
  "time": "2027-01-10T18:00",
  "note": "Watch with friends"
}
```
