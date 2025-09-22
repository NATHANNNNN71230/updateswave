import Head from 'next/head';
import BlurText from '../components/BlurText';
import GradualBlur from '../components/GradualBlur';

export default function Home() {
  return (
    <>
      <Head>
        <title>Wave Agency – Architectes de votre succès intégral</title>
        <meta
          name="description"
          content="Nous construisons votre activité de A à Z : identité visuelle, site web, marketing digital, automatisations IA et plus encore."
        />
      </Head>
      {/* Top blur overlay */}
      <GradualBlur height={120} position="top" maxBlur={8} />
      <main style={{ padding: '8rem 2rem', minHeight: '100vh' }}>
        <section style={{ maxWidth: '960px', margin: '0 auto' }}>
          {/* Heading with blur reveal */}
          <h1 className="text-5xl font-normal mb-6">
            <BlurText text="Architectes de votre succès intégral" />
          </h1>
          <p style={{ fontSize: '1.25rem', lineHeight: 1.6 }}>
            Nous construisons votre activité de A à Z : identité visuelle, site web,
            marketing digital, automatisations IA, print et graphisme et
            événementiel. Recevez votre devis personnalisé en 24 h.
          </p>
        </section>
      </main>
    </>
  );
}