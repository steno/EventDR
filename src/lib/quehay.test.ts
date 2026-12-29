import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatQueHayListings,
  parseQueHayListingHtml,
  queHayListingUrl,
} from "./quehay";

const FIXTURE = `
<html><body>
<main><h1>Busca eventos</h1><p>Filtros only — cards are streamed outside main.</p></main>
<div hidden id="S:3">
  <article class="event-card ">
    <a class="card-hit-area" href="/eventos/kerubanda-fiesta-oficial-navidad-imbert-2026-12-30?funcion=abc">
      <span class="sr-only">Ver Kerubanda</span>
    </a>
    <div class="event-photo"><span class="category-badge" data-category="conciertos">Conciertos</span></div>
    <div class="event-body">
      <h3><a href="/eventos/kerubanda-fiesta-oficial-navidad-imbert-2026-12-30?funcion=abc">Kerubanda: La Fiesta Oficial de la Navidad en Imbert (Puerto Plata, 30 de diciembre)</a></h3>
      <div class="event-meta"><span>30 dic de 2026 · 22:00</span></div>
      <div class="event-meta event-place"><span>Bomba Texaco · Puerto Plata</span></div>
      <div class="card-bottom"><span class="price ">Desde RD$700</span></div>
    </div>
  </article>
  <article class="event-card ">
    <h3><a href="/eventos/new-years-eve-2027-neutro-teeva-puerto-plata-2026-12-31">NEUTRO Fin de Año</a></h3>
    <div class="event-meta"><span>31 dic de 2026 · 23:00</span></div>
    <div class="event-meta event-place"><span>Teeva Golf · Puerto Plata</span></div>
    <div class="card-bottom"><span class="price ">Precio no publicado</span></div>
  </article>
</div>
</body></html>
`;

describe("Qué Hay listing parser", () => {
  it("reads event cards that sit outside main", () => {
    const listings = parseQueHayListingHtml(FIXTURE);
    assert.equal(listings.length, 2);
    assert.equal(
      listings[0]?.title,
      "Kerubanda: La Fiesta Oficial de la Navidad en Imbert (Puerto Plata, 30 de diciembre)",
    );
    assert.equal(listings[0]?.dateText, "30 dic de 2026 · 22:00");
    assert.equal(listings[0]?.venue, "Bomba Texaco · Puerto Plata");
    assert.equal(listings[0]?.price, "Desde RD$700");
    assert.equal(listings[0]?.category, "Conciertos");
    assert.match(
      listings[0]?.url ?? "",
      /quehayrd\.com\.do\/eventos\/kerubanda-fiesta-oficial-navidad-imbert-2026-12-30/,
    );
  });

  it("formats listings for the ingest enricher", () => {
    const text = formatQueHayListings(
      parseQueHayListingHtml(FIXTURE),
      "Qué Hay RD · Puerto Plata",
    );
    assert.match(text, /Event: Kerubanda/);
    assert.match(text, /Venue: Teeva Golf/);
    assert.ok(text.length > 80);
  });

  it("builds paginated city board URLs", () => {
    assert.equal(
      queHayListingUrl("sosua", 2),
      "https://quehayrd.com.do/eventos?city=sosua&page=2&kind=event",
    );
  });
});
