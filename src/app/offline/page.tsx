export const dynamic = "force-static";

export default function Offline() {
  return (
    <div className="container-x py-20 text-center">
      <p className="text-5xl">📡</p>
      <h1 className="mt-4 text-2xl font-bold">Nu ești conectat la internet</h1>
      <p className="mt-2 text-muted">Verifică conexiunea și încearcă din nou.</p>
    </div>
  );
}
