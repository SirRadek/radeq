import { expect, test, type Locator, type Page } from '@playwright/test';
import sharp from 'sharp';

test('homepage core flow works', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Weby, které vypadají dobře, rychle se hýbou a pomáhají prodávat.' }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Vyzkoušet web' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Co dostanete' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Matrix' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Důkazy' })).toHaveCount(0);
  await expect(page.getByText('Rychlý web')).toHaveCount(0);
  await expect(page.getByText('VYBERTE TYP WEBU')).toHaveCount(0);
  await expect(page.getByText('servo-lock')).toHaveCount(0);
  await expect(page.locator('#matrix')).toHaveAttribute('data-hydrated', 'true', { timeout: 15_000 });
  await expect(page.getByText('Co chcete postavit')).toHaveCount(0);
  await expect(page.getByText(/Jakou .* chcete vid/)).toBeVisible();
  await expect(page.getByText(/Vizu.* styl uk/)).toBeVisible();
  await expect(page.locator('.matrix-control-group--styles')).toHaveCount(0);
  await expect(page.locator('.module-style-picker')).toHaveCount(1);
  await expect(page.locator('.module-style-picker .style-chip')).toHaveCount(4);
  const matrix = page.locator('#matrix');
  await expect(matrix.locator('.matrix-browser')).toBeVisible();
  await expect(matrix.locator('[data-preview-screen]')).toHaveAttribute('data-module', 'service-landing');
  await expect(matrix.locator('.matrix-lifecycle-card')).toHaveCount(4);
  await expect(matrix.getByText('Co kontrolujeme')).toBeVisible();
  await expect(matrix.getByText('Co se může zlepšit')).toBeVisible();
  await expect(matrix.getByText('Proč je to důležité')).toBeVisible();
  await expect(matrix.getByText('Dlouhodobá správa')).toBeVisible();
  await expect(matrix.locator('.preview-screen__lead-form strong')).toHaveText('Poptávkový tok');
  await expect(matrix.locator('.preview-screen__metrics dt').filter({ hasText: 'Kvalita poptávky' })).toBeVisible();
  await expect(matrix.getByRole('link', { name: 'Otevřít detail ukázky' })).toHaveAttribute(
    'href',
    '/ukazky/workflow/robustni-pracovni',
  );
  await expect(matrix.getByRole('link', { name: 'Zobrazit všechny styly' })).toHaveAttribute(
    'href',
    '/ukazky/workflow/robustni-pracovni#styly',
  );
  await expect(page.locator('html')).toHaveAttribute('data-motion-ready', /true|reduced/);
  await expect(page.locator('html')).toHaveAttribute('data-motion-scene', /top|matrix|section|audience|demo|handoff|systems|terminal/);

  await page.getByRole('button', { name: /Správa \/ admin/ }).click();
  await page.getByRole('button', { name: 'Futuristický' }).click();
  await expect(
    page.getByRole('heading', {
      name: 'Admin rozhraní, které ukáže stav webu, obsahu nebo procesu bez chaosu.',
    }),
  ).toBeVisible();
  await expect(page.getByText('Co jde sledovat')).toBeVisible();
  await expect(page.getByText('Stav záznamů, chyby automatizace a reakce týmu.')).toBeVisible();
  await expect(page.locator('.matrix-preview')).toHaveAttribute('data-module', 'admin-dashboard');
  await expect(page.locator('.matrix-preview')).toHaveAttribute('data-style', 'cyber-2036');
  await expect(matrix.locator('[data-preview-screen]')).toHaveAttribute('data-module', 'admin-dashboard');
  await expect(matrix.locator('.preview-screen__queue h4')).toHaveText('Fronta úprav');
  await expect(matrix.locator('.preview-screen__side-panel > strong')).toHaveText('Stav záznamů');
  await expect(page.locator('.module-style-picker')).toHaveCount(1);
  await expect(page.locator('.module-style-picker .style-chip')).toHaveCount(4);

  await page.getByRole('button', { name: /E-shop/ }).click();
  await expect(page.locator('.matrix-preview')).toHaveAttribute('data-module', 'eshop-offers');
  await expect(matrix.locator('[data-preview-screen]')).toHaveAttribute('data-module', 'eshop-offers');
  await expect(matrix.locator('.matrix-browser-bar > span')).toHaveText('Porovnání variant');
  await expect(matrix.locator('.preview-screen__metrics dd')).toContainText([
    'Zvýšit volbu varianty',
    'Snížit opuštění kroku',
    'Snížit dotazy před nákupem',
  ]);
  await expect(matrix.locator('.preview-screen__metrics')).not.toContainText(/64%|-18%|-9/);
  await expect(matrix.locator('.preview-screen__offer-grid')).not.toContainText(/Start|Growth|Care/);
  await expect(matrix.getByText('Doporučit variantu')).toBeVisible();

  await page.getByRole('textbox', { name: 'Jméno' }).fill('Jan Siroky');
  await page.getByRole('textbox', { name: 'E-mail' }).fill('jan@example.com');
  await page.getByRole('combobox', { name: 'Typ projektu' }).selectOption('Data, databáze a formuláře');
  await page.getByRole('textbox', { name: 'Zpráva' }).fill('Potřebuji zjednodušit poptávkovou cestu.');
  await expect(page.getByText('Typ projektu: Data, databáze a formuláře')).toBeVisible();
  await expect(page.getByText('Zpráva: Potřebuji zjednodušit poptávkovou cestu.')).toBeVisible();

  await page.getByRole('button', { name: 'Spustit kočičku' }).click();
  await expect(page.getByRole('button', { name: 'Spustit kočičku' })).toHaveCount(0);
  const mascot = page.locator('.core-canvas');
  await expect(page.locator('.core-canvas canvas')).toBeVisible();
  await expect(mascot).toHaveAttribute('data-model-source', /local:\/\/radeq-ginger-ghost/);
  await expect(mascot).toHaveAttribute('data-cat-rig-version', /custom-contract-v1|legacy-quaternius-v1/);
  await expect(mascot).toHaveAttribute('data-cat-rig-quality', /contract|legacy|partial/);
  await expect(mascot).toHaveAttribute('data-cat-texture', 'procedural-tabby-v1');
  await expect(mascot).toHaveAttribute('data-cat-motion', 'platform');
  await expect(mascot).toHaveAttribute('data-cat-scene', /top|matrix|terminal|section|audience|demo|handoff|systems/);
  await expect(mascot).toHaveAttribute('data-cat-facing', /left|right/);
  await expect(mascot).toHaveAttribute('data-cat-hunt-state', /idle|watching|stalk|laser|prePounce/);
  await expect(mascot).toHaveAttribute('data-cat-pointer-speed', /^\d+\.\d{3}$/);
  await expect(mascot).toHaveAttribute('data-cat-front-crouch', /^\d+\.\d{3}$/);
  await expect(mascot).toHaveAttribute('data-cat-air-dive', /^-?\d+\.\d{3}$/);
  await expect(mascot).toHaveAttribute('data-cat-turn-yaw', /^-?\d+\.\d{3}$/);
  await expect(mascot).toHaveAttribute('data-platform-count', /^[1-9]\d*$/);
  await expect(mascot).toHaveAttribute('data-platform-id', /hero|matrix|audience|demo|handoff|system|contact/);
  await expect(mascot).toHaveAttribute('data-mascot-state', /idle|watching/);
  await page.mouse.move(60, 140);
  await expect(mascot).toHaveAttribute('data-pointer-active', 'true');
  await expect(mascot).toHaveAttribute('data-pointer-mode', 'viewport');
  await expect(mascot).toHaveAttribute('data-mascot-state', 'watching');

  const box = await mascot.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move(box!.x - 12, box!.y - 12);
  await mascot.hover({ position: { x: box!.width * 0.8, y: box!.height * 0.35 } });
  await expect(mascot).toHaveAttribute('data-mascot-state', 'watching');
  await page.mouse.down();
  await expect(mascot).toHaveAttribute('data-mascot-state', 'petting');
  await page.mouse.up();
});

test('core panel keeps decorative fallback clipped on tablet', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/');

  await expect(page.locator('.core-panel')).toHaveCSS('overflow', 'hidden');
});

test('contact terminal keeps required fields native-validatable', async ({ page }) => {
  await page.goto('/');

  const form = page.locator('#terminal form');
  await expect(form.locator('input[required], select[required], textarea[required]')).toHaveCount(4);
  await expect(form).toHaveJSProperty('noValidate', false);
  expect(await form.evaluate((node: HTMLFormElement) => node.checkValidity())).toBe(false);

  await fillContactTerminal(page);

  expect(await form.evaluate((node: HTMLFormElement) => node.checkValidity())).toBe(true);
});

test('contact terminal shows submit progress and stores API success', async ({ page }) => {
  let requestPayload: Record<string, unknown> | null = null;
  let releaseResponse: () => void = () => {};
  const responseGate = new Promise<void>((resolve) => {
    releaseResponse = resolve;
  });

  await page.route('**/api/leads', async (route) => {
    requestPayload = route.request().postDataJSON() as Record<string, unknown>;
    await responseGate;
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true, leadId: 'lead_test_1234' }),
    });
  });

  await page.goto('/');
  await fillContactTerminal(page);

  const terminal = page.locator('#terminal');
  const submitButton = terminal.locator('button[type="submit"]');
  await submitButton.click();

  await expect(submitButton).toBeDisabled();
  await expect(submitButton).toHaveText(/Odesílám|Sending/);
  await expect(terminal.locator('.terminal-status')).toContainText(/Odesílám|Sending/);
  releaseResponse();
  await expect(terminal.locator('.terminal-status')).toContainText('lead_test_1234');
  await expect(submitButton).toBeEnabled();
  expect(requestPayload).toMatchObject({
    name: 'Jan Siroky',
    email: 'jan@example.com',
    source_path: '/',
    referrer: '',
    locale: 'cs',
  });
});

test('contact terminal surfaces API validation failures', async ({ page }) => {
  await page.route('**/api/leads', async (route) => {
    await route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: false,
        error: 'Lead validation failed.',
        details: ['Missing required field: message'],
      }),
    });
  });

  await page.goto('/');
  await fillContactTerminal(page);
  await page.locator('#terminal button[type="submit"]').click();

  await expect(page.locator('#terminal .terminal-status')).toContainText(
    'Lead validation failed. Missing required field: message',
  );
});

test('homepage website example catalog links to generated examples', async ({ page }) => {
  await page.goto('/');

  const gallery = page.locator('#demos');
  await gallery.scrollIntoViewIfNeeded();
  await expect(gallery.getByRole('heading', { name: 'Ukázky webů podle použití.' })).toBeVisible();
  await expect(gallery.locator('.website-example-card')).toHaveCount(4);
  await expect(gallery.getByText('Lehká AI')).toHaveCount(0);
  await expect(gallery.getByText('Data a databáze')).toHaveCount(0);
  await expect(gallery.getByText('Dokumenty a převody')).toHaveCount(0);
  await expect(gallery.locator('.website-example-card__styles a[href="/ukazky/eshop/hrave-retro"]')).toBeVisible();
  await expect(gallery.locator('.website-example-card__styles a[href="/ukazky/blog/cisty-moderni"]')).toBeVisible();
  await expect(gallery.locator('.website-example-card__styles a[href="/ukazky/workflow/futuristicky"]')).toBeVisible();
  await expect(gallery.locator('.website-example-card__styles a[href="/ukazky/admin/robustni-pracovni"]')).toBeVisible();

  await gallery.locator('a[href="/ukazky/eshop/hrave-retro"]').first().click();
  await expect(page).toHaveURL(/\/ukazky\/eshop\/hrave-retro$/);
});

test('homepage website example links are keyboard focusable', async ({ page }) => {
  await page.goto('/');

  const gallery = page.locator('#demos');
  await gallery.scrollIntoViewIfNeeded();
  const workflowStyleLink = gallery.locator('.website-example-card__styles a[href="/ukazky/workflow/futuristicky"]');

  await workflowStyleLink.focus();
  await expect(workflowStyleLink).toBeFocused();
  await expect(workflowStyleLink).toHaveText('Futuristický');
});

test('static website example routes render shareable layout pages', async ({ page }) => {
  await page.goto('/ukazky/eshop/hrave-retro');
  await expect(page.locator('html')).toHaveAttribute('lang', 'cs');
  await expect(page.getByRole('heading', { name: /E-shop \/ nabídka/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Zpět na ukázky webů' })).toHaveAttribute('href', '/#demos');
  await expect(page.getByRole('link', { name: 'Zobrazit všechny styly' })).toHaveAttribute('href', '#styly');
  await expect(page.getByRole('link', { name: 'Chci podobný web' })).toHaveAttribute('href', '/#terminal');
  await expect(page.locator('[data-preview-screen]')).toHaveAttribute('data-module', 'eshop-offers');
  await expect(page.getByText('Co ukázka řeší')).toBeVisible();
  await expect(page.getByText('Rozložení stránky')).toBeVisible();
  await expect(page.getByText('Co lze sledovat')).toBeVisible();
  await expect(page.getByText('Co lze dlouhodobě spravovat')).toBeVisible();
  await expect(page.locator('#styly a')).toHaveCount(4);

  await page.goto('/en/examples/admin/robust-work');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { name: /Admin \/ management/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to website examples' })).toHaveAttribute('href', '/en/#demos');
  await expect(page.locator('[data-preview-screen]')).toHaveAttribute('data-module', 'admin-dashboard');
  await expect(page.getByText('What can be managed long term')).toBeVisible();
});

test('website example catalog remains usable on mobile and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.locator('#demos').scrollIntoViewIfNeeded();

  const gallery = page.locator('#demos');
  await expect(gallery.locator('.website-example-card')).toHaveCount(4);

  const cardBox = await gallery.locator('.website-example-card').first().boundingBox();
  expect(cardBox).not.toBeNull();
  expect(cardBox!.width).toBeLessThanOrEqual(390);

  await gallery.locator('.website-example-card__primary[href="/ukazky/admin/robustni-pracovni"]').click();
  await expect(page).toHaveURL(/\/ukazky\/admin\/robustni-pracovni$/);
  await expect(page.locator('[data-preview-screen]')).toHaveAttribute('data-module', 'admin-dashboard');
});

test('autopilot command center renders supervised static flow', async ({ page }) => {
  await page.goto('/autopilot');

  await expect(page.locator('html')).toHaveAttribute('lang', 'cs');
  await expect(page.getByRole('heading', { name: /Autopilot v3 command center/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Project inventory' })).toBeVisible();
  await expect(page.getByText('Radeq.cz v2 local workspace')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Skill and plugin coverage' })).toBeVisible();
  await expect(page.getByText('Context7', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Agent prompt library' })).toBeVisible();
  await expect(page.getByText('Gemini Critic', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Verification gates' })).toBeVisible();
  await expect(page.getByText('Browser evidence', { exact: true })).toBeVisible();
  await expect(page.getByText('No autonomous execution runtime in v3 MVP.')).toBeVisible();
});

test('3D cat launch is hydrated for an immediate first-viewport click', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: /kočičku|cat/i }).click();

  const canvas = page.locator('.core-canvas canvas');
  await expect(canvas).toBeVisible({ timeout: 10_000 });
  await expect.poll(async () => canvasHasPaintedPixels(canvas), { timeout: 5_000 }).toBe(true);
  await expect(page.locator('.core-canvas')).toHaveAttribute('data-mascot-state', /idle|watching/);
});

test('3D cat launch respects reduced motion without leaving a blank panel', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await page.getByRole('button', { name: /kočičku|cat/i }).click();

  await expect(page.locator('.core-canvas canvas')).toHaveCount(0);
  await expect(page.locator('.core-load-state')).toContainText(/motion|pohyb/i);
});

async function fillContactTerminal(page: Page) {
  const terminal = page.locator('#terminal');
  await expect(page.locator('#matrix')).toHaveAttribute('data-hydrated', 'true', { timeout: 15_000 });

  const nameField = terminal.getByRole('textbox', { name: /Jméno|Name/ });
  const emailField = terminal.getByRole('textbox', { name: /E-mail|Email/ });
  const typeField = terminal.getByRole('combobox', { name: /Typ projektu|Project type/ });
  const messageField = terminal.getByRole('textbox', { name: /Zpráva|Message/ });

  await nameField.fill('Jan Siroky');
  await emailField.fill('jan@example.com');
  await typeField.selectOption({ index: 1 });
  await messageField.fill('Need a tested lead capture flow.');

  await expect(nameField).toHaveValue('Jan Siroky');
  await expect(emailField).toHaveValue('jan@example.com');
  await expect(typeField).not.toHaveValue('');
  await expect(messageField).toHaveValue('Need a tested lead capture flow.');
}

async function canvasHasPaintedPixels(canvas: Locator) {
  const screenshot = await canvas.screenshot();
  const { data } = await sharp(screenshot)
    .resize(32, 32, { fit: 'fill' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let index = 0; index < data.length; index += 4) {
    const red = data[index] ?? 0;
    const green = data[index + 1] ?? 0;
    const blue = data[index + 2] ?? 0;
    const alpha = data[index + 3] ?? 0;

    if (alpha > 0 && red + green + blue > 8) return true;
  }

  return false;
}
