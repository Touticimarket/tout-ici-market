import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function MaisonJardinPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fb",
        minHeight: "100vh",
      }}
    >
<UniformCategoryBanner imageSrc="/accueil-originales/maison-jardin.webp" alt="Bannière Maison, Bricolage et Jardin" />

      <h1
        style={{
          color: "#0047BB",
          fontSize: "48px",
          marginBottom: "10px",
        }}
      >
        🏡 Maison, Bricolage & Jardin
      </h1>

      <p style={{ fontSize: "22px", color: "#555" }}>
        Retrouvez tout pour la maison, le mobilier, la décoration,
        le bricolage, les outils, le jardin et l’aménagement extérieur sur TOUT ICI ANNONCES.
      </p>

      <div
        style={{
          marginTop: "40px",
          background: "#FFF6DD",
          padding: "30px",
          borderRadius: "20px",
          border: "1px solid #F6E4A7",
        }}
      >
        <h2>À venir 🚀</h2>
        <p>
          Canapés, meubles, déco, électroménager, outillage, bricolage, jardin,
          terrasse, piscine et dépôt d’annonce maison & jardin.
        </p>
      </div>
    </main>
  );
}
