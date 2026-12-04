import {autoSpecimens, specimenHref} from "../../../../lib/autoSpecimens";
import {specimenVisual, specimenViews} from "../../../../lib/specimenVisuals";
import {colmarReference} from "../../../../lib/colmarStock";

export function GET() {
  const vehicles = autoSpecimens.filter(record => record.g === "Passion Automobiles").map(record => {
    const official = colmarReference(record.id);
    return {
    id: record.id,
    title: record.title,
    brand: record.marque,
    trim: record.finition,
    location: record.city,
    dealership: record.shop,
    price: record.price,
    details: record.details,
    image: official?.cover ?? specimenVisual(record.id),
    illustrated: !official && Boolean(specimenVisual(record.id)),
    views: official?.photoCount ?? (specimenVisual(record.id) ? specimenViews.length : 0),
    href: specimenHref(record.id),
    };
  });
  return Response.json({vehicles}, {
    headers: {"Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300"},
  });
}
