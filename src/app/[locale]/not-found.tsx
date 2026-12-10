import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-ink px-6 py-24 text-center text-white">
      <div>
        <p className="font-display text-7xl font-bold text-red">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found · Página no encontrada</h1>
        <div className="mt-8 flex justify-center gap-3">
          <Link className="btn btn-primary" href="/en">Home</Link>
          <Link className="btn btn-outline-light" href="/es">Inicio</Link>
        </div>
      </div>
    </section>
  );
}
