// Testa o site já publicado, como um visitante comum (sem login).
import assert from 'node:assert';
import { chromium, devices, firefox, webkit } from 'playwright';

const sites = { 'GitHub Pages': 'https://thiagomarkes.github.io/Projetos-iniciais', Netlify: 'https://projetos-iniciais.netlify.app' };
const targets = process.platform === 'win32'
  ? [['Windows Edge', chromium, { channel: 'msedge' }, {}], ['Windows Chrome', chromium, { channel: 'chrome' }, {}], ['Windows Firefox', firefox, {}, {}]]
  : [['iPhone', webkit, {}, devices['iPhone 13']], ['iPad', webkit, {}, devices['iPad (gen 7)']], ['Android', chromium, {}, devices['Pixel 7']]];
const paths = ['/', '/servicos', '/servicos/manutencao-preventiva', '/portfolio', '/sobre', '/depoimentos', '/orcamento', '/contato', '/privacidade'];

for (const [site, base] of Object.entries(sites)) {
  for (const [name, engine, launch, device] of targets) {
    const browser = await engine.launch(launch);
    const page = await (await browser.newContext(device)).newPage();
    const errors = [], broken = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400 && r.request().method() === 'GET') broken.push(`${r.status()} ${new URL(r.url()).pathname}`); });
    const step = async (label, run) => {
      try { await run(); console.log(`RESULT ok   | ${site} | ${name} | ${label}`); }
      catch (e) { process.exitCode = 1; console.log(`RESULT FAIL | ${site} | ${name} | ${label}: ${e.message.split('\n')[0]}`); }
    };
    await step('todas as páginas abrem com HTTPS, sem login e sem rolagem lateral', async () => {
      for (const path of paths) {
        const res = await page.goto(base + path, { timeout: 30000 });
        assert.equal(res.status(), 200, `${path} respondeu ${res.status()}`);
        assert.ok(page.url().startsWith(base), `redirecionou para ${new URL(page.url()).host}`);
        assert.match(await page.title(), /ECTEC/, path);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `rolagem lateral em ${path}`);
      }
    });
    await step('menu', async () => {
      await page.goto(base + '/', { timeout: 30000 });
      await page.waitForTimeout(3000);
      const button = page.getByRole('button', { name: 'Menu' });
      if (await button.isVisible()) await button.click();
      await page.locator('#menu').getByRole('link', { name: 'Contato' }).click({ timeout: 10000 });
      await page.waitForURL(/contato/, { timeout: 15000 });
    });
    await step('WhatsApp e telefone com o número certo', async () => {
      await page.goto(base + '/contato', { timeout: 30000 });
      assert.match(await page.locator('.float-whats').getAttribute('href', { timeout: 10000 }), /wa\.me\/5584987093354/);
      assert.equal(await page.getByRole('link', { name: 'Ligar' }).getAttribute('href', { timeout: 10000 }), 'tel:84987093354');
    });
    await step('formulário chega ao envio por WhatsApp', async () => {
      await page.goto(base + '/orcamento', { timeout: 30000 });
      await page.waitForTimeout(3000);
      await page.getByLabel('Nome completo *').fill('Teste', { timeout: 10000 });
      await page.getByLabel('Telefone/WhatsApp *').fill('84999999999');
      await page.getByLabel('Tipo de serviço *').selectOption({ index: 1 });
      await page.getByLabel('Tipo de equipamento *').selectOption({ index: 1 });
      await page.getByLabel('Endereço ou região do atendimento *').fill('Extremoz');
      await page.getByLabel('Descrição do problema ou serviço *').fill('Teste automático');
      await page.locator('input[name=consent]').check();
      await page.getByRole('button', { name: 'Enviar solicitação' }).click();
      await page.getByRole('link', { name: 'Enviar pelo WhatsApp' }).waitFor({ timeout: 20000 });
    });
    await step('sem erros nem arquivos faltando', async () => {
      assert.deepEqual(errors, []);
      assert.deepEqual([...new Set(broken)].slice(0, 5), []);
    });
    await browser.close();
  }
}
