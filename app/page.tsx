import KontaktForm from '../components/KontaktForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold">John D. Goltz</h1>
        <p className="mt-6 text-xl md:text-2xl">
          Quereinsteiger aus Logistik → IT-Allrounder / Web-Fullstack
        </p>
        <p className="mt-4 max-w-2xl text-lg text-gray-300">
          Ehrlich, bodenständig, lösungsorientiert. Suche Minijob (520–603 €) nach Feierabend.
        </p>
      </section>

      {/* About */}
      <section className="py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Über mich</h2>
          <p className="text-lg text-gray-300">
            Ich bin John D. Goltz, 30 Jahre jung und seit meiner Kindheit technikbegeistert. 
            Nach vielen Jahren in der Logistik habe ich mich entschieden, den Quereinstieg in die IT zu wagen.
            Aktuell lerne ich intensiv Next.js, Python, CrewAI und kleine Automatisierungen.
          </p>
        </div>
      </section>

      {/* Kontaktformular */}
      <KontaktForm />

      {/* Footer */}
      <footer className="bg-gray-800 py-8 text-center">
        <p>&copy; 2026 John D. Goltz</p>
        <a 
          href="https://github.com/johngoltz/" 
          target="_blank" 
          className="text-blue-400 hover:text-blue-300 mt-2 inline-block"
        >
          GitHub: johngoltz
        </a>
      </footer>
    </main>
  );
}