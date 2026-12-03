import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function TelephonesPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fb",
        minHeight: "100vh",
      }}
    >
<UniformCategoryBanner imageSrc="/accueil-originales/telephones.webp" alt="Bannière TV, Téléphonie et Informatique" />

      <h1
        style={{
          color: "#0047BB",
          fontSize: "48px",
          marginBottom: "10px",
        }}
      >
        📺 TV, Téléphonie & Informatique
      </h1>

      <p style={{ fontSize: "22px", color: "#555" }}>
        Retrouvez tous les smartphones, télévisions, consoles,
        ordinateurs et produits high-tech sur TOUT ICI Market.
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
          TV, téléphonie, informatique, gaming, consoles,
          multimédia et dépôt d’annonce high-tech.
        </p>
      </div>
    </main>
  );
}
