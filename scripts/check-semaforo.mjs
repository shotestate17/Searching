// Revisión del semáforo fuera de la app (para cron / tarea programada):
//   npm run check
// Recalcula plazos, detecta cambios de color y dispara notificaciones/email.

import { getDb } from '../lib/db.js';
import { revisarSemaforo } from '../lib/semaforo.js';

const db = getDb();
const cambios = await revisarSemaforo(db);
if (cambios.length === 0) {
  console.log('Semáforo revisado: sin cambios.');
} else {
  console.log(`Semáforo revisado: ${cambios.length} cambio(s):`);
  for (const c of cambios) console.log(' -', JSON.stringify(c));
}
