export default function PokedexLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <p><strong>Sección Pokédex (Layout anidado)</strong></p>
      {children}
    </section>
  );
}