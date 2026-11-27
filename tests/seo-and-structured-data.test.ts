import test from "node:test";
import assert from "node:assert/strict";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildElectricianJsonLd,
  buildOrganizationJsonLd,
  buildServicesJsonLd,
  serializeJsonLd,
} from "../src/lib/structured-data.ts";
import { buildPageMetadata } from "../src/lib/seo.ts";
import { normalizeSiteUrl } from "../src/config/site.ts";
import { serviceCategories } from "../src/content/services.ts";
import { editorialTopics, getPublishedArticles } from "../src/content/articles.ts";

test("Organization e Electrician JSON-LD não inventam endereço, CNPJ, avaliações, funcionários ou horários", () => {
  const org = buildOrganizationJsonLd();
  const electrician = buildElectricianJsonLd();

  assert.equal(org["@type"], "Organization");
  assert.equal(electrician["@type"], "Electrician");

  const forbiddenWhenUnconfigured = [
    "address",
    "geo",
    "taxID",
    "aggregateRating",
    "review",
    "numberOfEmployees",
    "openingHours",
    "openingHoursSpecification",
    "hasCredential",
  ];

  for (const field of forbiddenWhenUnconfigured) {
    assert.equal(org[field], undefined, `Organization não deve conter ${field}`);
    assert.equal(
      electrician[field],
      undefined,
      `Electrician não deve conter ${field}`
    );
  }
});

test("Service JSON-LD lista todas as categorias confirmadas sem dados inventados", () => {
  const schema = buildServicesJsonLd(serviceCategories);
  assert.equal(schema["@type"], "ItemList");
  const list = schema.itemListElement as Array<{ item: Record<string, unknown> }>;
  assert.equal(list.length, serviceCategories.length);
  assert.equal(list[0].item["@type"], "Service");
});

test("BreadcrumbList JSON-LD gera posições sequenciais corretas", () => {
  const crumb = buildBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Serviços", path: "/servicos" },
  ]);
  assert.equal(crumb["@type"], "BreadcrumbList");
  const items = crumb.itemListElement as Array<{ position: number; name: string }>;
  assert.equal(items.length, 2);
  assert.equal(items[0].position, 1);
  assert.equal(items[1].position, 2);
});

test("Article JSON-LD gera estrutura válida para artigos futuros", () => {
  const article = buildArticleJsonLd({
    title: "Manutenção elétrica preventiva em galpões",
    excerpt: "Guia técnico sobre manutenção preventiva.",
    slug: "manutencao-eletrica-preventiva-galpoes",
    topic: "Manutenção Preventiva",
    publishedAt: "2026-12-01",
    authorName: "Roberto Gomes",
  });
  assert.equal(article["@type"], "Article");
  assert.equal(article.inLanguage, "pt-BR");
});

test("Metadata por página gera Open Graph (com imagem), Twitter Cards e sem canonical artificial antes do domínio oficial", () => {
  const meta = buildPageMetadata({
    title: "Serviços Elétricos",
    description: "Instalações e manutenção elétrica profissional.",
    path: "/servicos",
  });

  assert.equal(meta.title, "Serviços Elétricos");
  assert.ok(meta.openGraph);
  assert.ok(Array.isArray(meta.openGraph.images) && meta.openGraph.images.length > 0);
  assert.ok(meta.twitter);
  assert.ok(Array.isArray(meta.twitter.images) && meta.twitter.images.length > 0);
  assert.equal(meta.alternates, undefined);
});

test("Estrutura editorial possui os 6 pilares planejados e zero artigos superficiais publicados", () => {
  assert.equal(editorialTopics.length, 6);
  assert.equal(getPublishedArticles().length, 0);
});

test("serializeJsonLd escapa caractere < para prevenir injeção de tag </script> (XSS)", () => {
  const serialized = serializeJsonLd({
    "@context": "https://schema.org",
    name: "</script><script>alert(1)</script>",
  });
  assert.equal(serialized.includes("</script>"), false);
  assert.equal(serialized.includes("\\u003c/script>"), true);
});

test("normalizeSiteUrl normaliza domínio sem protocolo e ignora URL inválida sem quebrar a aplicação", () => {
  assert.deepEqual(normalizeSiteUrl(undefined), {
    siteUrl: "http://localhost:3000",
    hasOfficialDomain: false,
  });
  assert.deepEqual(normalizeSiteUrl("alveseletrica.com.br"), {
    siteUrl: "https://alveseletrica.com.br",
    hasOfficialDomain: true,
  });
  assert.deepEqual(normalizeSiteUrl("https://alveseletrica.com.br/"), {
    siteUrl: "https://alveseletrica.com.br",
    hasOfficialDomain: true,
  });
  assert.deepEqual(normalizeSiteUrl("not a valid url :::"), {
    siteUrl: "http://localhost:3000",
    hasOfficialDomain: false,
  });
});
