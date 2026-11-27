import type { Site } from "#src/core/site.ts";

export const site: Site = {
  brand: { product: "Example", seal: "Ex", color: "auth" },
  organization: {
    legalName: "Example Software S.L.",
    taxId: "ESB00000000",
    registry: "Registro Mercantil de Madrid, Tomo 0, Folio 0, Hoja M-000000",
    address: { street: "Calle Ejemplo 1", postalCode: "28001", locality: "Madrid", region: "Madrid", country: "ES" },
    email: "hello@example.com",
  },
  supervisoryAuthority: { name: "Agencia Española de Protección de Datos", url: "https://www.aepd.es" },
  securityContact: "security@example.com",
  privacyPolicyVersion: "2026-11-26",
  ai: { search: true, training: true },
  consent: { purposes: [], gpcPurposes: [] },
  sameAs: [],
};
