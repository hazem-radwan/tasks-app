import { http, HttpResponse } from 'msw';

const items = [
  { id: 1, title: 'First Item', description: 'This is the first item', status: 'active' },
  { id: 2, title: 'Second Item', description: 'This is the second item', status: 'inactive' },
  { id: 3, title: 'Archived Item', description: 'This is archived', status: 'archived' },
];

export const handlers = [
  http.get('http://localhost:4000/api/tasks', () => HttpResponse.json(items)),
];
