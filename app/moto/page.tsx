import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function MotoPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fb",
        minHeight: "100vh",
      }}
    >
<UniformCategoryBanner imageSrc="/e145a25f-1997-44c7-a69e-447406de830d.png" alt="Bannière Motos" />

      <h1
        style={{
          color: "#0047BB",
          fontSize: "48px",
          marginBottom: "10px",
        }}
      >
        🏍️ Moto
      </h1>

      <p style={{ fontSize: "22px", color: "#555" }}>
        Retrouvez toutes les annonces moto sur TOUT ICI ANNONCES.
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
          Motos, scooters, quads, professionnels, particuliers,
          dépôt d’annonce moto…
        </p>
      </div>
    </main>
  );
}
