import SEOHead from '../components/SEOHead';

// Page non listée (pas de lien dans le menu, le footer ni le sitemap).
// noindex + nofollow : les moteurs de recherche ne l'indexent pas.
// Ce n'est pas une protection d'accès : toute personne qui a l'URL peut la voir.
const KitMarque = () => (
    <main className="main">
        <SEOHead
            title="Kit marque LegOmnia"
            description="Logo et icône LegOmnia à télécharger."
            noIndex={true}
        />

        <section className="container" style={{ padding: '120px 0 80px' }}>
            <h1 className="main-title">Kit <em className="highlight">marque</em></h1>

            <div style={{ display: 'grid', gap: '48px', marginTop: '48px' }}>
                <div>
                    <h2>Logo</h2>
                    <img src="/kit-marque/logo-legomnia.svg" alt="Logo LegOmnia" style={{ maxWidth: '480px', width: '100%', height: 'auto' }} />
                    <p>
                        <a href="/kit-marque/logo-legomnia.svg" download>Télécharger le logo (SVG)</a>
                    </p>
                </div>

                <div>
                    <h2>Icône</h2>
                    <img src="/kit-marque/icone-page-web.svg" alt="Icône LegOmnia" style={{ maxWidth: '240px', width: '100%', height: 'auto' }} />
                    <p>
                        <a href="/kit-marque/icone-page-web.svg" download>Télécharger l'icône (SVG)</a>
                    </p>
                </div>
            </div>
        </section>
    </main>
);

export default KitMarque;
