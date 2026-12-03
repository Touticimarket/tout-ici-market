import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function BricolagePage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fb",
        minHeight: "100vh",
      }}
    >
<UniformCategoryBanner imageSrc="/accueil-originales/maison-jardin.webp" alt="Bannière Bricolage" />

      <h1
        style={{
          color: "#0047BB",
          fontSize: "48px",
          marginBottom: "10px",
        }}
      >
        🛠️ Bricolage
      </h1>

      <p style={{ fontSize: "22px", color: "#555" }}>
        Retrouvez tous les outils, matériaux, équipements
        et articles de bricolage sur TOUT ICI Market.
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
          Outils, matériaux, peinture, jardinage,
          construction, rénovation et dépôt d’annonce bricolage.
        </p>
      </div>
    </main>
  );
}
