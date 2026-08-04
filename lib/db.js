import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';

export function dataDir() {
  const dir = process.env.DATA_DIR || path.join(process.cwd(), 'data');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function uploadsDir() {
  const dir = path.join(dataDir(), 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS ajustes (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  nombre TEXT NOT NULL DEFAULT '',
  direccion TEXT NOT NULL DEFAULT '',
  ciudad_estado_zip TEXT NOT NULL DEFAULT '',
  ssn_ultimos4 TEXT NOT NULL DEFAULT '',
  fecha_nacimiento TEXT NOT NULL DEFAULT '',
  email_notificaciones TEXT NOT NULL DEFAULT ''
);
INSERT OR IGNORE INTO ajustes (id) VALUES (1);

CREATE TABLE IF NOT EXISTS cuentas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  acreedor_original TEXT NOT NULL,
  cobrador_actual TEXT NOT NULL DEFAULT '',
  direccion_cobrador TEXT NOT NULL DEFAULT '',
  numero_parcial TEXT NOT NULL DEFAULT '',
  monto REAL NOT NULL DEFAULT 0,
  fecha_apertura TEXT NOT NULL DEFAULT '',
  fecha_primera_morosidad TEXT NOT NULL DEFAULT '',
  buros TEXT NOT NULL DEFAULT '[]',
  motivo_disputa TEXT NOT NULL DEFAULT '',
  estado TEXT NOT NULL DEFAULT 'activa',
  fecha_primer_contacto_cobrador TEXT NOT NULL DEFAULT '',
  plantilla_variante INTEGER NOT NULL DEFAULT 0,
  color_validacion TEXT NOT NULL DEFAULT '',
  creado_en TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS disputas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cuenta_id INTEGER NOT NULL REFERENCES cuentas(id) ON DELETE CASCADE,
  buro TEXT NOT NULL,
  tipo TEXT NOT NULL,
  fecha_envio TEXT NOT NULL DEFAULT '',
  fecha_recepcion TEXT NOT NULL DEFAULT '',
  certificado_usps TEXT NOT NULL DEFAULT '',
  info_adicional_fecha TEXT NOT NULL DEFAULT '',
  fecha_limite TEXT NOT NULL DEFAULT '',
  respuesta_recibida TEXT NOT NULL DEFAULT '',
  resultado TEXT NOT NULL DEFAULT 'sin_respuesta',
  notas_respuesta TEXT NOT NULL DEFAULT '',
  color_actual TEXT NOT NULL DEFAULT 'verde',
  relato_hechos TEXT NOT NULL DEFAULT '',
  peticion TEXT NOT NULL DEFAULT '',
  creado_en TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS documentos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  disputa_id INTEGER NOT NULL REFERENCES disputas(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  ruta TEXT NOT NULL,
  mime TEXT NOT NULL DEFAULT '',
  tamano INTEGER NOT NULL DEFAULT 0,
  subido_en TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS eventos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cuenta_id INTEGER,
  disputa_id INTEGER,
  tipo TEXT NOT NULL,
  detalle TEXT NOT NULL DEFAULT '',
  creado_en TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notificaciones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  asunto TEXT NOT NULL,
  cuerpo TEXT NOT NULL DEFAULT '',
  email_enviado INTEGER NOT NULL DEFAULT 0,
  error_email TEXT NOT NULL DEFAULT '',
  leida INTEGER NOT NULL DEFAULT 0,
  creado_en TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_disputas_cuenta ON disputas(cuenta_id);
CREATE INDEX IF NOT EXISTS idx_documentos_disputa ON documentos(disputa_id);
CREATE INDEX IF NOT EXISTS idx_eventos_cuenta ON eventos(cuenta_id);
`;

let _db = null;

export function getDb() {
  if (_db) return _db;
  const file = path.join(dataDir(), 'disputas.db');
  _db = new Database(file);
  _db.pragma('journal_mode = WAL');
  _db.pragma('foreign_keys = ON');
  _db.exec(SCHEMA);
  return _db;
}

// Para tests: base independiente (en memoria o archivo temporal).
export function openDb(file = ':memory:') {
  const db = new Database(file);
  db.pragma('foreign_keys = ON');
  db.exec(SCHEMA);
  return db;
}

export function registrarEvento(db, { cuenta_id = null, disputa_id = null, tipo, detalle = '' }) {
  db.prepare(
    'INSERT INTO eventos (cuenta_id, disputa_id, tipo, detalle) VALUES (?, ?, ?, ?)'
  ).run(cuenta_id, disputa_id, tipo, detalle);
}
