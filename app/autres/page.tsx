import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function AutresPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fb",
        minHeight: "100vh",
      }}
    >
<UniformCategoryBanner imageSrc="/accueil-originales/autres.webp" alt="Bannière Autres catégories" />

      <h1
        style={{
          color: "#0047BB",
          fontSize: "48px",
          marginBottom: "10px",
        }}
      >
        ➕ Autres catégories
      </h1>

      <p style={{ fontSize: "22px", color: "#555" }}>
        Retrouvez toutes les autres annonces, objets,
        services et catégories diverses sur
        TOUT ICI Market.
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
          Divers, collections, animaux, événements,
          services locaux et dépôt d’annonce
          autres catégories.
        </p>
      </div>
    </main>
  );
}
