export const transactionRoutes=[
 {value:"Immobilier professionnel",slug:"immobilier-professionnel",title:"Immobilier professionnel"},
 {value:"Achat",slug:"achat",title:"Biens immobiliers en vente"},
 {value:"Vente",slug:"vente",title:"Biens immobiliers à vendre"},
 {value:"Location",slug:"location",title:"Biens immobiliers à louer"},
 {value:"Colocation",slug:"colocation",title:"Colocations"},
 {value:"Location saisonnière",slug:"location-saisonniere",title:"Locations saisonnières"},
 {value:"Viager",slug:"viager",title:"Biens immobiliers en viager"},
 {value:"Location-accession",slug:"location-accession",title:"Location-accession"},
 {value:"Immobilier neuf",slug:"immobilier-neuf",title:"Immobilier neuf"},
 {value:"Autres transactions",slug:"autres-transactions",title:"Autres transactions immobilières"}
];
export const transactionHeading=(value:string)=>transactionRoutes.find(t=>t.value===value)?.title||"Immobilier";
