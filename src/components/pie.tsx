import Link from "next/link";

export function Pie({ children }: { children?: React.ReactNode }) {
  return (
    <footer className="pie ancho">
      <div>
        <p><strong>Poller.ia</strong><br />Monitoreo ambiental para galpones de pollos en Uruguay.</p>
        <nav aria-label="Legal">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos de uso</Link>
        </nav>
      </div>
      {children}
    </footer>
  );
}
