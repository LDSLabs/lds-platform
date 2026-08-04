import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const readProjectFile = (relativePath) =>
  readFile(new URL(`../${relativePath}`, import.meta.url), 'utf8');

const [ptBr, en, productDemoSource, purchaseCtaSource] = await Promise.all([
  readProjectFile('src/locales/pt-BR.json').then(JSON.parse),
  readProjectFile('src/locales/en.json').then(JSON.parse),
  readProjectFile('src/components/ProductDemo/ProductDemo.jsx'),
  readProjectFile('src/components/PurchaseCta/PurchaseCta.jsx'),
]);

test('shows the approved rounded duration in both languages', () => {
  assert.equal(ptBr.productDemo.eyebrow, 'Demonstração real · 56 segundos');
  assert.equal(en.productDemo.eyebrow, 'Real demonstration · 56 seconds');
  assert.doesNotMatch(ptBr.productDemo.eyebrow, /55 segundos/);
  assert.doesNotMatch(en.productDemo.eyebrow, /55 seconds/);
});

test('uses the ProductDemo label when sales are enabled', () => {
  assert.equal(ptBr.productDemo.cta, 'Conhecer a Founder License');
  assert.equal(en.productDemo.cta, 'View the Founder License');
  assert.match(productDemoSource, /labelKey="productDemo\.cta"/);
  assert.match(purchaseCtaSource, /salesConfig\.salesEnabled && salesConfig\.checkoutUrl/);
  assert.match(purchaseCtaSource, /\{t\(labelKey\)\}/);
});

test('falls back to the global disabled label when sales are disabled', () => {
  assert.equal(ptBr.cta.disabledLabel, 'Vendas ainda não liberadas');
  assert.equal(en.cta.disabledLabel, 'Sales not open yet');
  assert.doesNotMatch(productDemoSource, /disabledLabelKey=/);
  assert.match(purchaseCtaSource, /disabledLabelKey = 'cta\.disabledLabel'/);
  assert.match(purchaseCtaSource, /\{t\(disabledLabelKey\)\}/);
});

test('uses boarding event only in the English scene summary', () => {
  const scenes = en.productDemo.summary.scenes.join(' ');
  assert.match(scenes, /boarding event/);
  assert.doesNotMatch(scenes, /pickup event/);
  assert.equal(
    ptBr.productDemo.summary.scenes[2],
    'Reference Application com autenticação e registro de embarque.',
  );
});
