import { expect, test } from '@playwright/test';

test('renders dashboard shell with data from the mock API', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Obsluga wnioskow obywatelskich' })).toBeVisible();
  await expect(page.getByTestId('todo-list')).toBeVisible();
  await expect(page.getByText('Zweryfikowac wniosek o wydanie dowodu osobistego')).toBeVisible();

  await page.getByTestId('search-input').fill('awarii');
  await page.getByTestId('refresh-button').click();

  await expect(page.getByText('Przekazac zgloszenie awarii oswietlenia do dzialu technicznego')).toBeVisible();
  await expect(page.getByText('Zweryfikowac wniosek o wydanie dowodu osobistego')).toBeHidden();
});

test('supports OpenAPI todo update and delete endpoints', async ({ request }) => {
  const listResponse = await request.get('/api/v1/todos');
  expect(listResponse.ok()).toBeTruthy();

  const todos = (await listResponse.json()) as Array<{
    id: number;
    title: string;
    completed: boolean;
    createdAt: string;
  }>;
  const todo = todos.find((item) => item.id === 4) ?? todos[0];

  const updateResponse = await request.put(`/api/v1/todos/${todo.id}`, {
    data: {
      ...todo,
      title: `${todo.title} - e2e`,
      completed: true
    }
  });

  await expect(updateResponse).toBeOK();
  await expect(await updateResponse.json()).toEqual({
    ...todo,
    title: `${todo.title} - e2e`,
    completed: true
  });

  const deleteResponse = await request.delete(`/api/v1/todos/${todo.id}`);
  expect(deleteResponse.status()).toBe(204);

  const secondDeleteResponse = await request.delete(`/api/v1/todos/${todo.id}`);
  expect(secondDeleteResponse.status()).toBe(404);
});