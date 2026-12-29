export default function ImmoDescription({description}:{description:string}) {
 return <section className="tim-immo-description" aria-label="Descriptif du bien"><h2>Descriptif du bien</h2><p>{description.trim()||"Descriptif non renseigné."}</p></section>;
}
