export type ListingTax={confirmed:boolean;rate:number|null;recuperable:boolean|null};
const euros=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"});
export default function ListingPriceInfo({price,previous,tax}:{price:number|null;previous?:number|null;tax?:ListingTax}){
 if(price===null)return null;
 const rate=tax?.rate;
 const ht=tax?.confirmed&&rate!=null&&Number.isFinite(rate)&&rate>=0&&rate<=100?Math.round(price*100/(1+rate/100))/100:null;
 return <>
  {previous!=null&&previous>price&&<p style={{color:"#14552e",fontWeight:700}}>Baisse de prix · <del>{euros.format(previous)}</del> · −{euros.format(previous-price)}</p>}
  {tax&&<div className="tax-note">
   {ht!==null?<><div>Prix HT <strong className="tim-price" data-price-display>{euros.format(ht)}</strong></div><div>TVA {rate?.toLocaleString("fr-FR")} % · {euros.format(price-ht)}</div><div>Prix TTC <strong className="tim-price" data-price-display>{euros.format(price)}</strong></div></>:<div>{tax.confirmed?"Prix total à payer · ":""}Taux de TVA non renseigné</div>}
   <div>{tax.recuperable===true?"TVA récupérable déclarée":tax.recuperable===false?"TVA non récupérable":"Récupérabilité de la TVA non renseignée"}</div>
  </div>}
 </>;
}
