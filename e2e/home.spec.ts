import { expect, test } from '@playwright/test';

test.describe('Site institucional', () => {
  test('mostra a proposta de valor e metadados', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Gestos de Carinho/);
    await expect(
      page.getByRole('heading', { level: 1, name: /Carinho constante/i }),
    ).toBeVisible();
    await expect(
      page.locator('meta[name="description"]'),
    ).toHaveAttribute('content', /gestos de carinho/i);
  });

  test('tem todas as seções com um único h1', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    for (const id of ['sobre', 'solucoes', 'diferenciais', 'confianca', 'contato']) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
  });

  test('não exibe cases, depoimentos ou clientes inventados', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('blockquote')).toHaveCount(0);
    await expect(page.getByText(/Ainda não temos clientes/)).toBeVisible();
  });

  test('o CTA principal leva para entrar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Começar agora' }).click();
    await expect(page).toHaveURL(/\/entrar$/);
    await expect(page.getByRole('heading', { name: 'Entrar' })).toBeVisible();
  });

  test('o link "Entrar" do topo leva para entrar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Entrar', exact: true }).first().click();
    await expect(page).toHaveURL(/\/entrar$/);
  });

  test('formulário de contato valida campos antes de enviar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Enviar mensagem' }).click();
    await expect(page.getByText('Informe seu nome.')).toBeVisible();
    await expect(page.getByText('Informe um e-mail válido.')).toBeVisible();
    await expect(page.getByText(/precisa concordar|É preciso concordar/)).toBeVisible();
  });

  test('menu mobile abre e navega', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.getByRole('navigation', { name: 'Principal (celular)' })
      .getByRole('link', { name: 'Sobre' }).click();
    await expect(page).toHaveURL(/#sobre$/);
  });

  test('política de privacidade, sitemap e robots existem', async ({ page, request }) => {
    await page.goto('/privacidade');
    await expect(page.getByRole('heading', { level: 1, name: 'Política de privacidade' })).toBeVisible();
    expect((await request.get('/sitemap.xml')).ok()).toBeTruthy();
    expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /painel');
  });
});
