// Prueba de las cuentas con un Supabase simulado (no toca el proyecto real). Compilar con
// NEXT_PUBLIC_SUPABASE_URL=http://sb.test NEXT_PUBLIC_SUPABASE_ANON_KEY=anon-test npm run build
const { chromium } = require('playwright');
const B = 'http://localhost:3100';
const path = require('path');
const { handle, db, log } = require(path.join(__dirname, 'cuentas-mock.js'));
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.route('http://sb.test/**', handle);
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const check = (name, ok) => console.log(ok ? 'OK  ' : 'FAIL', name);
  await page.goto(B + '/aprende');
  await page.evaluate(() => localStorage.setItem('quipu-aprende-progress-v1', JSON.stringify(['conoce-la-placa-madre', 'resistencias'])));
  await page.reload();
  check('home shows Entrar', await page.getByRole('link', { name: 'Entrar' }).waitFor({ timeout: 4000 }).then(() => true, () => false));
  await page.getByRole('link', { name: 'Entrar' }).click();
  await page.waitForURL('**/aprende/cuenta');
  await page.getByRole('tab', { name: 'Crear cuenta' }).click();
  await page.getByLabel('Apodo').fill('Wayta');
  await page.getByLabel('Correo').fill('wayta@test.pe');
  await page.getByLabel('Contraseña').fill('clave1234');
  await page.getByLabel('Quechua').check();
  await page.screenshot({ path: path.join(__dirname, 'cuentas-1-registro.png') });
  await page.locator('form button[type=submit]').click();
  await page.getByText('Allillanchu, Wayta').waitFor({ timeout: 8000 });
  check('signup → profile in quechua', true);
  await page.waitForTimeout(800);
  check('guest progress imported to DB', db.progreso.filter((r) => r.alumno_id === 'u-1').length === 2);
  check('guest key cleared', (await page.evaluate(() => localStorage.getItem('quipu-aprende-progress-v1'))) === '[]');
  check('profile shows 2/', await page.getByText(/^2\/\d+$/).isVisible());
  // back to spanish for the rest
  await page.getByRole('switch').click();
  await page.getByLabel('Código del aula').fill('zzz999');
  await page.getByRole('button', { name: 'Unirme' }).click();
  check('bad code error', await page.getByText('Ese código de aula no existe').waitFor({ timeout: 4000 }).then(() => true, () => false) || await page.getByRole('alert').isVisible());
  await page.getByLabel('Código del aula').fill('abc123');
  await page.getByRole('button', { name: 'Unirme' }).click();
  await page.getByText('5to A').waitFor({ timeout: 5000 });
  check('joined aula listed', true);
  await page.screenshot({ path: path.join(__dirname, 'cuentas-2-perfil.png'), fullPage: true });
  // progress sync from a lesson: mark via store in a lesson page
  await page.goto(B + '/aprende');
  check('home shows apodo link', await page.getByRole('link', { name: 'Wayta' }).waitFor({ timeout: 4000 }).then(() => true, () => false));
  // edit apodo
  await page.goto(B + '/aprende/cuenta');
  await page.getByLabel('Apodo').fill('Wayta Q');
  await page.getByLabel('Español').check();
  await page.getByRole('button', { name: 'Guardar cambios' }).click();
  await page.getByText('Guardado.').waitFor({ timeout: 4000 });
  check('apodo saved', db.perfiles.find((x) => x.id === 'u-1').apodo === 'Wayta Q');
  await page.getByRole('button', { name: 'Cerrar sesión' }).click();
  await page.getByRole('heading', { name: 'Entrar a mi cuenta' }).waitFor({ timeout: 4000 });
  check('signed out', true);
  // wrong password then teacher login
  await page.getByLabel('Correo').fill('profe@test.pe');
  await page.getByLabel('Contraseña').fill('mala');
  await page.locator('form button[type=submit]').click();
  check('bad password message', await page.getByText('El correo o la contraseña no son correctos.').waitFor({ timeout: 4000 }).then(() => true, () => false));
  await page.getByLabel('Contraseña').fill('clave1234');
  await page.locator('form button[type=submit]').click();
  await page.getByRole('link', { name: 'Panel del docente' }).click();
  await page.waitForURL('**/aprende/docente');
  await page.getByText('ABC123').waitFor({ timeout: 5000 });
  await page.getByRole('button', { name: 'Wayta Q' }).waitFor({ timeout: 5000 });
  check('teacher sees student 2/', await page.getByText(/^2\/\d+$/).first().isVisible());
  await page.getByRole('button', { name: 'Wayta Q' }).click();
  await page.getByLabel('Nombre del aula nueva').fill('6to B');
  await page.getByRole('button', { name: 'Crear aula' }).click();
  await page.getByRole('heading', { name: '6to B' }).waitFor({ timeout: 5000 });
  check('aula created', db.aulas.length === 2);
  await page.screenshot({ path: path.join(__dirname, 'cuentas-3-docente.png'), fullPage: true });
  await page.goto(B + '/aprende/cuenta/recuperar');
  await page.getByLabel('Correo').fill('x@test.pe');
  await page.getByRole('button', { name: 'Enviar enlace' }).click();
  check('recover sent', await page.getByText(/te llegará un correo/).waitFor({ timeout: 4000 }).then(() => true, () => false));
  // lesson settings text for logged-in user
  const lessonSlug = 'conoce-la-placa-madre';
  await page.goto(B + '/aprende/leccion/' + lessonSlug);
  await page.waitForTimeout(1500);
  check('teacher progress read from account (empty)', (await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('quipu-aprende-progress-u-')))).length >= 1);
  console.log('errors', errors.filter((e) => !/favicon/.test(e)));
  console.log('unhandled', log.filter((l) => /unhandled/.test(l)));
  await browser.close();
})();
