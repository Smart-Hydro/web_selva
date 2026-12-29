import Link from 'next/link';
export default function NoEncontrado() {
  return (
    <main className="pg">
      <section className="hero solo"><div className="hx">
        <div className="kick2">Error 404</div>
        <h1>No encontramos esta página</h1>
        <p>Puede que la dirección haya cambiado. Le dejamos los accesos principales.</p>
        <div className="bs"><Link href="/" className="btn p">Ir al inicio</Link><Link href="/soluciones" className="btn s">Ver soluciones</Link><Link href="/contacto" className="btn s">Contacto</Link></div>
      </div></section>
    </main>
  );
}
