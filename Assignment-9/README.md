# Notes API (Express)

## Setup
Requires Node.js and npm.

```bash
npm install
npm start
```

The server runs at `http://localhost:3000`. Notes are stored in memory and reset when the server restarts.

## Endpoints

| Method | Endpoint | Success status |
|---|---|---:|
| GET | `/api/notes` | 200 |
| GET | `/api/notes/:id` | 200 |
| POST | `/api/notes` | 201 |
| PUT | `/api/notes/:id` | 200 |
| DELETE | `/api/notes/:id` | 200 |

Missing IDs return `404` with `{ "message": "Note not found" }`.
POST requires `title`, `content`, and `category`. PUT accepts any subset of those fields.

## Postman testing and screenshots
1. Import `postman/Notes-API.postman_collection.json` into Postman.
2. Start the server using `npm start`.
3. Run the collection requests in order. The POST test stores the created ID in the `noteId` collection variable, which the PUT and DELETE requests reuse.
4. For each request, open it and click **Send**. Capture a screenshot showing the request method/URL, response status, and response body. Save five screenshots for submission.

Expected statuses: GET all `200`, GET by ID `200`, POST `201`, PUT `200`, DELETE `200`.
