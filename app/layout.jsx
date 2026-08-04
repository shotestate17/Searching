import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Disputas de Crédito',
  description: 'Gestor local de disputas FCRA/FDCPA: plazos, cartas certificadas y evidencia.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header className="topbar">
          <div className="topbar-inner">
            <Link href="/" className="logo">⚖️ Disputas de Crédito</Link>
            <nav>
              <Link href="/">Panel</Link>
              <Link href="/cuentas">Cuentas</Link>
              <Link href="/disputas/nueva">Nueva disputa</Link>
              <Link href="/notificaciones">Notificaciones</Link>
              <Link href="/ajustes">Ajustes</Link>
            </nav>
          </div>
        </header>
        <main className="contenido">{children}</main>
        <footer className="pie">
          Todo se envía por correo certificado con acuse de recibo — esta app solo rastrea; nunca manda nada en línea.
        </footer>
      </body>
    </html>
  );
}
