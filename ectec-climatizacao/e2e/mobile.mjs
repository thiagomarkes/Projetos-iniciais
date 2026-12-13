// Testa o site nos motores do iPhone (WebKit) e do Android (Chromium).
import assert from 'node:assert';
import { chromium, devices, webkit } from 'playwright';

const base = 'http://localhost:3000';
const targets = [['iPhone', webkit, devices['iPhone 13']], ['iPhone SE', webkit, devices['iPhone SE']], ['iPad', webkit, devices['iPad (gen 7)']], ['Android', chromium, devices['Pixel 7']]];
let failed = 0;

for (const [name, engine, device] of targets) {
  const browser = await engine.launch();
  const page = await (await browser.newContext(device)).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const step = async (label, run) => {
    try { await run(); console.log(`ok   ${name}: ${label}`); }
    catch (e) { failed++; console.log(`FAIL ${name}: ${label}: ${e.message.split('\n')[0]}`); }
  };

  await step('páginas abrem sem rolagem lateral', async () => {
    for (const path of ['/', '/servicos', '/servicos/manutencao-preventiva', '/portfolio', '/sobre', '/depoimentos', '/orcamento', '/contato', '/privacidade', '/admin/login']) {
      const res = await page.goto(base + path);
      assert.equal(res.status(), 200, path);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `rolagem lateral em ${path}`);
    }
  });
  await step('menu', async () => {
    await page.goto(base, { waitUntil: 'networkidle' });
    const button = page.getByRole('button', { name: 'Menu' });
    if (await button.isVisible()) await button.tap();
    await page.locator('#menu').getByRole('link', { name: 'Contato' }).tap();
    await page.waitForURL('**/contato');
  });
  await step('links de WhatsApp e ligação', async () => {
    assert.match(await page.locator('.float-whats').getAttribute('href'), /^https:\/\/wa\.me\/55\d{11}\?/);
    assert.match(await page.getByRole('link', { name: 'Ligar' }).getAttribute('href'), /^tel:\d{11}$/);
  });
  await step('antes e depois responde ao toque', async () => {
    await page.goto(base + '/portfolio', { waitUntil: 'networkidle' });
    const box = page.locator('.compare');
    await box.scrollIntoViewIfNeeded();
    const { width, height } = await box.boundingBox();
    await box.tap({ position: { x: width * 0.2, y: height / 2 } });
    const value = Number(await box.locator('input').inputValue());
    assert.ok(value > 10 && value < 30, `posição ${value}`);
  });
  await step('ampliar e fechar foto', async () => {
    await page.locator('.zoom').tap();
    await page.locator('dialog[open]').waitFor();
    await page.getByRole('button', { name: 'Fechar' }).tap();
    await page.locator('dialog[open]').waitFor({ state: 'detached' });
  });
  await step('formulário com foto grande', async () => {
    await page.goto(base + '/orcamento');
    await page.waitForTimeout(3000); // espera a página ficar interativa
    // foto de câmera simulada: JPG grande, com muito detalhe
    const jpg = await page.evaluate(() => {
      const c = document.createElement('canvas'); c.width = 3000; c.height = 2250;
      const x = c.getContext('2d');
      for (let i = 0; i < 40000; i++) { x.fillStyle = `hsl(${i % 360} 60% 50%)`; x.fillRect((i * 37) % 3000, (i * 91) % 2250, 40, 40); }
      return c.toDataURL('image/jpeg', 0.95).split(',')[1];
    });
    const photo = { name: 'foto.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(jpg, 'base64') };
    await page.getByLabel('Nome completo *').fill('Teste');
    await page.getByLabel('Telefone/WhatsApp *').fill('84999999999');
    await page.getByLabel('Tipo de serviço *').selectOption({ index: 1 });
    await page.getByLabel('Tipo de equipamento *').selectOption({ index: 1 });
    await page.getByLabel('Endereço ou região do atendimento *').fill('Extremoz');
    await page.getByLabel('Descrição do problema ou serviço *').fill('Teste');
    await page.locator('input[name=photos]').setInputFiles([photo, photo, photo]);
    await page.locator('input[name=consent]').check();
    await page.getByRole('button', { name: 'Enviar solicitação' }).tap();
    await page.getByRole('link', { name: 'Enviar pelo WhatsApp' }).waitFor({ timeout: 20000 });
  });
  await step('sem erros de JavaScript', async () => assert.deepEqual(errors, []));
  await browser.close();
}
process.exit(failed ? 1 : 0);
