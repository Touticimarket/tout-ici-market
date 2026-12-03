import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function VacancesLoisirsPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fb",
        minHeight: "100vh",
      }}
    >
<UniformCategoryBanner imageSrc="/accueil-originales/loisirs-voyages.webp" alt="Bannière Loisirs et Voyages" />

      <h1
        style={{
          color: "#0047BB",
          fontSize: "48px",
          marginBottom: "10px",
        }}
      >
        🌴 Loisirs & Voyages
      </h1>

      <p style={{ fontSize: "22px", color: "#555" }}>
        Retrouvez toutes les offres de vacances, loisirs,
        voyages, activités et équipements de détente sur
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
          Voyages, hôtels, locations saisonnières,
          vélos, camping, nautisme, loisirs et dépôt
          d’annonce vacances & loisirs.
        </p>
      </div>
    </main>
  );
}
