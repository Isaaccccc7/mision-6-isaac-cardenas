export default function PokedexLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <p><strong>Sección Pokédex</strong></p>
      {children}
    </section>
  );
}