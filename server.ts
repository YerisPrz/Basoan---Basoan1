import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { frozenMushrooms, type FrozenMushroom } from './src/data/frozenMushrooms';

const app = express();
const port = Number(process.env.PORT || 3000);
const basePath = '/Basoan---Basoan1';
const dataDirectory = path.resolve(process.env.DATA_DIRECTORY || 'data');
const catalogFile = path.join(dataDirectory, 'mushrooms.json');
const sessionLifetimeMs = 8 * 60 * 60 * 1000;
const sessions = new Map<string, number>();
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const adminPassword = process.env.ADMIN_PASSWORD;
const isAdminConfigured = Boolean(adminPassword && adminPassword.length >= 12);

if (!isAdminConfigured) {
  console.warn('Panel admin desactivado: configura ADMIN_PASSWORD (mínimo 12 caracteres) para habilitarlo.');
}

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '32kb' }));

function getCookie(request: Request, name: string): string | undefined {
  const prefix = `${name}=`;
  return request.headers.cookie
    ?.split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(prefix))
    ?.slice(prefix.length);
}

async function readCatalog(): Promise<FrozenMushroom[]> {
  try {
    return JSON.parse(await fs.readFile(catalogFile, 'utf8')) as FrozenMushroom[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    await fs.mkdir(dataDirectory, { recursive: true });
    await writeCatalog(frozenMushrooms);
    return frozenMushrooms;
  }
}

async function writeCatalog(catalog: FrozenMushroom[]): Promise<void> {
  await fs.mkdir(dataDirectory, { recursive: true });
  const temporaryFile = `${catalogFile}.tmp`;
  await fs.writeFile(temporaryFile, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
  await fs.rename(temporaryFile, catalogFile);
}

function isSameOrigin(request: Request, response: Response, next: NextFunction): void {
  const origin = request.get('origin');
  if (!origin || origin !== `${request.protocol}://${request.get('host')}`) {
    response.status(403).json({ error: 'Origen de solicitud no permitido.' });
    return;
  }
  next();
}

function requireAdmin(request: Request, response: Response, next: NextFunction): void {
  if (!adminPassword || adminPassword.length < 12) {
    response.status(503).json({ error: 'El panel admin no está configurado.' });
    return;
  }

  const token = getCookie(request, 'basoan_admin');
  const expiresAt = token ? sessions.get(token) : undefined;

  if (!token || !expiresAt || expiresAt <= Date.now()) {
    if (token) sessions.delete(token);
    response.status(401).json({ error: 'Inicia sesión para continuar.' });
    return;
  }
  next();
}

function validMushroom(value: unknown): value is Omit<FrozenMushroom, 'id'> {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  const textFields = ['name', 'commonName', 'description', 'use'];

  return textFields.every((field) =>
    typeof record[field] === 'string'
    && record[field].trim().length > 0
    && record[field].length <= 1000
  )
    && (record.image === '' || (typeof record.image === 'string' && record.image.length <= 2000 && record.image.startsWith('https://')))
    && ['available', 'unavailable', 'pending', 'discontinued'].includes(String(record.status));
}

app.use((request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('X-Frame-Options', 'DENY');
  next();
});

app.get('/api/mushrooms', async (_request, response, next) => {
  try {
    const catalog = await readCatalog();
    response.setHeader('Cache-Control', 'no-store');
    response.json(catalog.filter((mushroom) => mushroom.status !== 'discontinued'));
  } catch (error) {
    next(error);
  }
});

app.get('/api/admin/session', (request, response) => {
  const token = getCookie(request, 'basoan_admin');
  const expiresAt = token ? sessions.get(token) : undefined;
  response.setHeader('Cache-Control', 'no-store');
  response.json({
    configured: isAdminConfigured,
    authenticated: isAdminConfigured && Boolean(expiresAt && expiresAt > Date.now())
  });
});

app.post('/api/admin/login', isSameOrigin, (request, response) => {
  if (!adminPassword || adminPassword.length < 12) {
    response.status(503).json({
      error: 'Panel admin desactivado. Configura ADMIN_PASSWORD en el archivo .env y reinicia el servidor.'
    });
    return;
  }

  const now = Date.now();
  const address = request.ip;
  const attempts = loginAttempts.get(address);

  if (attempts && attempts.resetAt > now && attempts.count >= 5) {
    response.status(429).json({ error: 'Demasiados intentos. Espera 15 minutos e inténtalo otra vez.' });
    return;
  }

  const submittedPassword = typeof request.body?.password === 'string' ? request.body.password : '';
  const expected = crypto.createHash('sha256').update(adminPassword).digest();
  const submitted = crypto.createHash('sha256').update(submittedPassword).digest();

  if (!crypto.timingSafeEqual(expected, submitted)) {
    const current = attempts && attempts.resetAt > now
      ? { count: attempts.count + 1, resetAt: attempts.resetAt }
      : { count: 1, resetAt: now + 15 * 60 * 1000 };
    loginAttempts.set(address, current);
    response.status(401).json({ error: 'Contraseña incorrecta.' });
    return;
  }

  loginAttempts.delete(address);
  const token = crypto.randomBytes(32).toString('base64url');
  sessions.set(token, now + sessionLifetimeMs);
  response.cookie('basoan_admin', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: sessionLifetimeMs,
    path: '/'
  });
  response.json({ authenticated: true });
});

app.post('/api/admin/logout', isSameOrigin, (request, response) => {
  const token = getCookie(request, 'basoan_admin');
  if (token) sessions.delete(token);
  response.clearCookie('basoan_admin', { httpOnly: true, sameSite: 'strict', path: '/' });
  response.json({ authenticated: false });
});

app.use('/api/admin', requireAdmin);

app.get('/api/admin/mushrooms', async (_request, response, next) => {
  try {
    response.setHeader('Cache-Control', 'no-store');
    response.json(await readCatalog());
  } catch (error) {
    next(error);
  }
});

app.post('/api/admin/mushrooms', isSameOrigin, async (request, response, next) => {
  try {
    if (!validMushroom(request.body)) {
      response.status(400).json({ error: 'Completa los campos y usa una imagen HTTPS válida.' });
      return;
    }
    const catalog = await readCatalog();
    const id = crypto.randomUUID();
    const mushroom: FrozenMushroom = { ...request.body, id };
    catalog.push(mushroom);
    await writeCatalog(catalog);
    response.status(201).json(mushroom);
  } catch (error) {
    next(error);
  }
});

app.put('/api/admin/mushrooms/:id', isSameOrigin, async (request, response, next) => {
  try {
    if (!validMushroom(request.body)) {
      response.status(400).json({ error: 'Completa los campos y usa una imagen HTTPS válida.' });
      return;
    }
    const catalog = await readCatalog();
    const index = catalog.findIndex((mushroom) => mushroom.id === request.params.id);
    if (index < 0) {
      response.status(404).json({ error: 'No se encontró esa especie.' });
      return;
    }
    const mushroom: FrozenMushroom = { ...request.body, id: request.params.id };
    catalog[index] = mushroom;
    await writeCatalog(catalog);
    response.json(mushroom);
  } catch (error) {
    next(error);
  }
});

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'Ruta de API no encontrada.' });
});

if (process.env.NODE_ENV === 'production') {
  const distDirectory = path.resolve('dist');
  app.use(basePath, express.static(distDirectory));
  app.get([basePath, `${basePath}/*`], (_request, response) => {
    response.sendFile(path.join(distDirectory, 'index.html'));
  });
} else {
  const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
}

app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
  console.error('Error en el servidor:', error);
  response.status(500).json({ error: 'Error interno del servidor.' });
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Basoan ejecutándose en http://localhost:${port}`);
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
