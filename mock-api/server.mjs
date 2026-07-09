import { createServer } from 'node:http';

const port = Number(process.env.MOCK_API_PORT ?? 3000);
const basePath = '/api/v1';

let nextId = 6;
let lastRealtimeInsertAt = Date.now();
const todos = [
  {
    id: 1,
    title: 'Zweryfikowac wniosek o wydanie dowodu osobistego',
    completed: false,
    createdAt: '2026-07-09T10:15:30Z'
  },
  {
    id: 2,
    title: 'Przekazac zgloszenie awarii oswietlenia do dzialu technicznego',
    completed: false,
    createdAt: '2026-07-09T10:18:12Z'
  },
  {
    id: 3,
    title: 'Uzupelnic dane w sprawie zameldowania',
    completed: true,
    createdAt: '2026-07-09T10:21:44Z'
  },
  {
    id: 4,
    title: 'Sprawdzic komplet dokumentow do dodatku mieszkaniowego',
    completed: false,
    createdAt: '2026-07-09T10:25:01Z'
  },
  {
    id: 5,
    title: 'Zamknac duplikat zgloszenia dotyczacego odpadow',
    completed: true,
    createdAt: '2026-07-09T10:32:09Z'
  }
];

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8'
  });
  response.end(JSON.stringify(payload));
}

function sendEmpty(response, statusCode) {
  response.writeHead(statusCode, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  response.end();
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';

    request.on('data', (chunk) => {
      body += chunk;
    });

    request.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });

    request.on('error', reject);
  });
}

function maybeAddRealtimeTodo() {
  const now = Date.now();

  if (now - lastRealtimeInsertAt < 30000) {
    return;
  }

  lastRealtimeInsertAt = now;
  todos.unshift({
    id: nextId,
    title: `Nowy wniosek obywatelski #${nextId}`,
    completed: false,
    createdAt: new Date().toISOString()
  });
  nextId += 1;
}

function getTodoId(pathname) {
  const match = pathname.match(/^\/api\/v1\/todos\/(\d+)$/);
  return match ? Number(match[1]) : null;
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', `http://${request.headers.host}`);

  if (request.method === 'OPTIONS') {
    sendEmpty(response, 204);
    return;
  }

  if (url.pathname === `${basePath}/todos` && request.method === 'GET') {
    maybeAddRealtimeTodo();
    const search = url.searchParams.get('search')?.trim().toLowerCase();
    const result = search
      ? todos.filter((todo) => todo.title.toLowerCase().includes(search))
      : todos;

    sendJson(response, 200, result);
    return;
  }

  const todoId = getTodoId(url.pathname);

  if (todoId && request.method === 'PUT') {
    const index = todos.findIndex((todo) => todo.id === todoId);

    if (index === -1) {
      sendJson(response, 404, { message: 'Zadanie nie istnieje.' });
      return;
    }

    try {
      const payload = await readBody(request);
      const updatedTodo = {
        id: todoId,
        title: String(payload.title ?? todos[index].title),
        completed: Boolean(payload.completed),
        createdAt: String(payload.createdAt ?? todos[index].createdAt)
      };

      todos[index] = updatedTodo;
      sendJson(response, 200, updatedTodo);
    } catch {
      sendJson(response, 400, { message: 'Nieprawidlowe JSON body.' });
    }

    return;
  }

  if (todoId && request.method === 'DELETE') {
    const index = todos.findIndex((todo) => todo.id === todoId);

    if (index === -1) {
      sendEmpty(response, 404);
      return;
    }

    todos.splice(index, 1);
    sendEmpty(response, 204);
    return;
  }

  sendJson(response, 404, { message: 'Endpoint nie istnieje.' });
});

server.listen(port, () => {
  console.log(`Mock API listening at http://localhost:${port}${basePath}`);
});