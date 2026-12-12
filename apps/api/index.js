import express from 'express';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import dotenv from 'dotenv';
import { Pool } from 'pg';
import { z } from 'zod';

dotenv.config();

const app = express();
const PORT = Number(process.env.API_PORT || process.env.PORT || 3001);

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

// Conexiune PostgreSQL via pool (înlocuiește SQLite)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 15,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

/**
 * Permite strict doar originile *.studio20.online și studio20.online
 * @param {string | undefined} originHeader
 * @returns {boolean}
 */
function isAllowedStudio20Origin(originHeader) {
  if (!originHeader || typeof originHeader !== 'string') {
    return false;
  }

  try {
    const parsed = new URL(originHeader);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    const hostname = parsed.hostname.toLowerCase();
    return hostname === 'studio20.online' || hostname.endsWith('.studio20.online');
  } catch {
    return false;
  }
}

// Middleware CORS strict pentru *.studio20.online + headere de securitate
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Vary', 'Origin');

  const origin = req.headers.origin;
  if (origin) {
    if (!isAllowedStudio20Origin(origin)) {
      return res.status(403).json({
        success: false,
        error: 'Origine CORS neautorizată. Este permis doar domeniul *.studio20.online.',
      });
    }

    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization, X-Requested-With'
    );
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  return next();
});

const ALLOWED_STUDIOS = [
  'București — Piața Unirii',
  'Cluj-Napoca — Andrei Mureșanu',
  'Pitești — Complex Fortuna',
  'LA',
  'Bogotá',
  'Remote',
];

const jobApplicationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Numele trebuie să conțină cel puțin 2 caractere.')
    .max(80, 'Numele poate conține maximum 80 de caractere.'),
  whatsapp: z
    .string()
    .trim()
    .regex(
      /^\+?[0-9\s\-().]{9,18}$/,
      'Numărul de WhatsApp nu are un format valid.'
    ),
  email: z
    .string()
    .trim()
    .email('Adresa de email nu este validă.')
    .max(160),
  studio: z.enum(
    /** @type {[string, ...string[]]} */ (ALLOWED_STUDIOS),
    { message: 'Selectează un studio valid.' }
  ),
  specialMessage: z
    .string()
    .trim()
    .max(1000, 'Mesajul special nu poate depăși 1000 de caractere.')
    .optional()
    .default(''),
  isOver18: z.literal(true, {
    message: 'Confirmarea vârstei minime de 18 ani este obligatorie.',
  }),
  privacyAccepted: z.literal(true, {
    message:
      'Acordul privind prelucrarea datelor (ANSPDCP nr. 0017147) este obligatoriu.',
  }),
});

app.get('/health', async (_req, res) => {
  try {
    if (!process.env.DATABASE_URL) {
      return res.status(200).json({
        status: 'degraded',
        service: 'studio20-api',
        database: 'not_configured',
      });
    }
    await pool.query('SELECT 1');
    return res.status(200).json({
      status: 'ok',
      service: 'studio20-api',
      database: 'postgresql',
    });
  } catch {
    return res.status(503).json({
      status: 'error',
      service: 'studio20-api',
      database: 'unreachable',
    });
  }
});

app.post('/api/jobs/submit', async (req, res) => {
  const parsed = jobApplicationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: 'Datele formularului sunt invalide.',
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const data = parsed.data;
  const applicantId = crypto.randomUUID();

  try {
    if (!process.env.DATABASE_URL) {
      return res.status(503).json({
        success: false,
        error: 'Conexiunea la baza de date PostgreSQL nu este configurată.',
      });
    }

    const insertSql = `
      INSERT INTO "Applicants" (
        "id",
        "name",
        "whatsapp",
        "email",
        "studio",
        "specialMessage",
        "isOver18",
        "privacyAccepted",
        "anspdcpReference",
        "status",
        "assignedRecruiter",
        "createdAt",
        "updatedAt"
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'ANSPDCP nr. 0017147', 'NEW', 'Manager Robert Vanderty', NOW(), NOW())
      RETURNING "id", "createdAt"
    `;

    const values = [
      applicantId,
      data.name,
      data.whatsapp,
      data.email.toLowerCase(),
      data.studio,
      data.specialMessage || null,
      data.isOver18,
      data.privacyAccepted,
    ];

    const result = await pool.query(insertSql, values);
    const createdRow = result.rows[0];

    return res.status(201).json({
      success: true,
      message:
        'Mulțumim! Robert Vanderty sau un recruiter te va contacta în cel mai scurt timp.',
      applicationId: createdRow.id,
      createdAt: createdRow.createdAt,
    });
  } catch {
    return res.status(500).json({
      success: false,
      error: 'Eroare internă la salvarea aplicării. Te rugăm să încerci din nou.',
    });
  }
});

// Pornire server doar la execuție directă (node apps/api/index.js)
const isDirectRun =
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  app.listen(PORT, '127.0.0.1', () => {
    console.info(`Studio20 API rulează pe http://127.0.0.1:${PORT}`);
  });
}

export default app;
