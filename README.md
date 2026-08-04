# Disputas de Crédito — gestor local (Next.js + SQLite)

App **100% local** para gestionar disputas de crédito bajo FCRA y FDCPA:
cuentas, plazos legales con semáforo, cartas personalizadas en PDF, correo
certificado con acuse de recibo, y expediente completo para escalar a la CFPB
o a un abogado. **La app nunca envía nada en línea** — solo rastrea lo que tú
mandas por correo certificado.

## Puesta en marcha

```bash
npm install
npm run dev        # desarrollo → http://localhost:3000
# o producción:
npm run build && npm start
```

Los datos viven en `./data/` (SQLite + documentos escaneados). Haz respaldo de
esa carpeta. Puedes moverla con la variable `DATA_DIR`.

### Notificaciones por email (opcional)

Copia `.env.example` a `.env` y configura tu SMTP. Pon tu email en **Ajustes**
dentro de la app. Sin SMTP, cada alerta queda registrada en la campana de
**Notificaciones** con el motivo del no-envío.

Para que el semáforo se revise aunque no abras la app (se revisa solo al
cargar el panel), programa:

```bash
npm run check      # cron sugerido: 0 8 * * *  (cada mañana)
```

## Flujo de uso

1. **Ajustes** — tu nombre, dirección, últimos 4 del SSN: salen en cada carta.
2. **Cuentas → Nueva** — registra la cuenta (acreedor original, cobrador,
   número parcial, monto, fechas, burós, motivo). Si hay cobrador, captura la
   **fecha del primer contacto**: solo tienes 30 días para pedir validación.
3. **Nueva disputa** — elige tipo (buró §611, furnisher §623, validación
   FDCPA §809) y escribe **tus hechos específicos** (obligatorio: la app
   rechaza cartas sin relato propio — los burós descartan como "frívolas" las
   disputas en masa). Cada cuenta usa una **variante de redacción distinta**.
4. **Descarga el PDF** — carta + hoja con la dirección del buró para el sobre.
   Mándala por **correo certificado con acuse de recibo** y registra el número
   de certificado USPS y, cuando llegue el acuse verde, la fecha de recepción.
5. **Registra la respuesta** — verificado / borrado / actualizado / sin
   respuesta. Si es **"verificado"**, la app genera automáticamente la
   solicitud de **Method of Verification (FCRA §611(a)(7))**: con quién
   hablaron, cuándo y qué documentos revisaron.
6. **Sube tus escaneos** a cada disputa (carta firmada, recibo del correo,
   acuse, respuesta del buró) y usa el **Expediente** de la cuenta para
   imprimir toda la evidencia si escalas a CFPB o a un abogado.

## Reglas de plazos implementadas

| Regla | Plazo |
|---|---|
| Buró §611: reinvestigación | 30 días desde que **recibe** (acuse) |
| Info adicional dentro de los 30 días | se extiende a **45 días** |
| Furnisher §623: disputa directa | 30 días |
| Validación de deuda FDCPA §809 | solicitarla dentro de **30 días** del primer contacto del cobrador |
| MOV §611(a)(7) | 15 días |
| Plazo vencido sin verificación | el item **debe borrarse**: cuenta en rojo + carta de seguimiento exigiendo eliminación (§611(a)(5)(A)) |

**Semáforo**: 🟢 verde (en plazo) · 🟡 amarillo (faltan ≤ 5 días) · 🔴 rojo
(vencido sin respuesta). Cada cambio de color genera notificación en la app y
por email (con SMTP configurado). El panel incluye calendario de vencimientos.

## Pruebas

```bash
npm test           # unitarias: plazos, semáforo, plantillas, PDF (26)
npm run build
npm run selftest   # end-to-end contra el servidor real (44 verificaciones)
```

## Nota

Esta herramienta organiza tus disputas y plazos; no es asesoría legal.
