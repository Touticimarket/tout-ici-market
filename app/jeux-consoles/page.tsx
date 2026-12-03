import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function JeuxConsolesPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fb",
        minHeight: "100vh",
      }}
    >
<UniformCategoryBanner imageSrc="/accueil-originales/telephones.webp" alt="Bannière Jeux et consoles" />

      <h1
        style={{
          color: "#0047BB",
          fontSize: "48px",
          marginBottom: "10px",
        }}
      >
        🎮 Jeux & Consoles
      </h1>

      <p style={{ fontSize: "22px", color: "#555" }}>
        Retrouvez toutes les consoles, jeux vidéo,
        accessoires gaming et produits multimédia
        sur TOUT ICI Market.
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
          PlayStation, Xbox, Nintendo, PC Gaming,
          accessoires, jeux vidéo et dépôt d’annonce gaming.
        </p>
      </div>
    </main>
  );
}
