const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (sub) => `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub, role: 'authenticated', exp: Math.floor(Date.now() / 1000) + 3600 })}.sig`;
const db = {
  users: [{ id: 'u-doc', email: 'profe@test.pe', password: 'clave1234' }],
  perfiles: [{ id: 'u-doc', apodo: 'Profe Rosa', idioma: 'es', rol: 'docente' }],
  progreso: [], aulas: [{ id: 'a1', nombre: '5to A', codigo: 'ABC123', activa: true, docente_id: 'u-doc', creado_en: '2026-12-01' }], inscripciones: [],
};
const log = [];
const userObj = (u) => ({ id: u.id, aud: 'authenticated', role: 'authenticated', email: u.email, identities: [{ id: u.id }], app_metadata: {}, user_metadata: {}, created_at: '2026-12-06T00:00:00Z' });
const session = (u) => ({ access_token: jwt(u.id), token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r-' + u.id, user: userObj(u) });
const who = (req) => { const a = req.headers()['authorization'] || ''; try { return JSON.parse(Buffer.from(a.split(' ')[1].split('.')[1], 'base64url')).sub; } catch { return null; } };
const filt = (rows, params) => rows.filter((r) => [...params].every(([k, v]) => {
  if (['select', 'order', 'on_conflict', 'limit'].includes(k)) return true;
  if (v.startsWith('eq.')) return String(r[k]) === v.slice(3);
  if (v.startsWith('in.(')) return v.slice(4, -1).split(',').map((x) => x.replace(/"/g, '')).includes(String(r[k]));
  return true;
}));
async function handle(route) {
  const req = route.request(); const url = new URL(req.url()); const p = url.pathname; const m = req.method();
  const body = req.postData() ? JSON.parse(req.postData()) : null; const me = who(req);
  log.push(`${m} ${p}${url.search}`);
  const json = (status, data) => route.fulfill({ status, contentType: 'application/json', body: data === undefined ? '' : JSON.stringify(data) });
  if (m === 'OPTIONS') return route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
  if (p === '/auth/v1/signup') {
    if (db.users.find((u) => u.email === body.email)) return json(422, { code: 'user_already_exists', msg: 'User already registered' });
    const u = { id: 'u-' + db.users.length, email: body.email, password: body.password }; db.users.push(u);
    const md = body.data || {}; db.perfiles.push({ id: u.id, apodo: md.apodo || 'Alumno', idioma: md.idioma === 'qu' ? 'qu' : 'es', rol: 'alumno' });
    return json(200, session(u));
  }
  if (p === '/auth/v1/token') { const u = db.users.find((x) => x.email === body.email && x.password === body.password); return u ? json(200, session(u)) : json(400, { code: 'invalid_credentials', msg: 'Invalid login credentials' }); }
  if (p === '/auth/v1/logout') return route.fulfill({ status: 204 });
  if (p === '/auth/v1/recover') return json(200, {});
  if (p === '/auth/v1/user') { const u = db.users.find((x) => x.id === me); return u ? json(200, userObj(u)) : json(401, { msg: 'no' }); }
  if (p.startsWith('/rest/v1/')) {
    const t = p.slice(9); const params = url.searchParams;
    if (t === 'rpc/unirse_a_aula') { const a = db.aulas.find((x) => x.codigo === body.p_codigo && x.activa); if (!a) return json(400, { code: 'P0001', message: 'Código de aula no válido' }); if (!db.inscripciones.find((i) => i.aula_id === a.id && i.alumno_id === me)) db.inscripciones.push({ aula_id: a.id, alumno_id: me, creado_en: new Date().toISOString() }); return json(200, a.id); }
    const rows = db[t];
    if (m === 'GET') {
      let out = filt(rows, params).map((r) => ({ ...r }));
      if (t === 'inscripciones') out = out.map((r) => ({ ...r, aulas: { nombre: db.aulas.find((a) => a.id === r.aula_id)?.nombre }, perfiles: { apodo: db.perfiles.find((x) => x.id === r.alumno_id)?.apodo } }));
      if ((req.headers()['accept'] || '').includes('vnd.pgrst.object')) return out.length ? json(200, out[0]) : json(406, { code: 'PGRST116' });
      return json(200, out);
    }
    if (m === 'POST') { for (const r of [].concat(body)) { if (t === 'progreso' && rows.find((x) => x.alumno_id === r.alumno_id && x.leccion_slug === r.leccion_slug)) continue; if (t === 'aulas') Object.assign(r, { id: 'a' + (rows.length + 1), codigo: 'QWE' + (rows.length + 100), activa: true, creado_en: new Date().toISOString() }); if (t === 'progreso') r.completada_en = new Date().toISOString(); rows.push(r); } return json(201); }
    if (m === 'PATCH') { filt(rows, params).forEach((r) => Object.assign(r, body)); return route.fulfill({ status: 204 }); }
    if (m === 'DELETE') { const del = new Set(filt(rows, params)); db[t] = rows.filter((r) => !del.has(r)); return route.fulfill({ status: 204 }); }
  }
  return json(404, { msg: 'unhandled ' + p });
}
module.exports = { handle, db, log };
