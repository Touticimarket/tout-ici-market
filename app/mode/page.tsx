import UniformCategoryBanner from "../components/UniformCategoryBanner";
export default function ModePage() {
  return (
    <main style={{ padding: "40px", fontFamily: "Arial", background: "#f8f9fb", minHeight: "100vh" }}>
<UniformCategoryBanner imageSrc="/depot/photos-valides/mode-accessoires.jpg" alt="Bannière Mode et accessoires" />

      <h1 style={{ color: "#0047BB", fontSize: "48px" }}>👕 Mode</h1>
      <p style={{ fontSize: "22px", color: "#555" }}>
        Vêtements, chaussures, accessoires et articles de mode sur TOUT ICI Market.
      </p>
    </main>
  );
}
