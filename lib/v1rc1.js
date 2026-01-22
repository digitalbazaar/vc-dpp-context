/*!
 * Copyright (c) 2025-2026 Digital Bazaar, Inc. All rights reserved.
 */
// Use JSON style for context
/* eslint @stylistic/quotes: ['error', 'double'] */
/* eslint @stylistic/quote-props: ['error', 'always'] */
/* eslint-disable @stylistic/key-spacing */

export default
/* context-url: https://w3id.org/vc-dpp/v1rc1 */
/* context-begin */
{
  "@context": {
    "@protected": true,
    "DisabledPersonParkingPlacard": {
      "@id": "https://w3id.org/vc-dpp#DisabledPersonParkingPlacard",
      "@context": {
        "@protected": true,
        "id": "@id",
        "type": "@type",
        "placardExpirationDate": {
          "@id": "https://w3id.org/vc-dpp#placardExpirationDate",
          "@type": "http://www.w3.org/2001/XMLSchema#date"
        },
        "placardNumber": "https://w3id.org/vc-dpp#placardNumber",
        "placardType": "https://w3id.org/vc-dpp#placardType"
      }
    },
    "PlacardHolder": {
      "@id": "https://w3id.org/vc-dpp#PlacardHolder",
      "@context": {
        "@protected": true,
        "id": "@id",
        "type": "@type",
        "dateOfBirth": {
          "@id": "https://w3id.org/vc-dpp#dateOfBirth",
          "@type": "http://www.w3.org/2001/XMLSchema#date"
        },
        "entitledPlacard": "https://w3id.org/vc-dpp#entitledPlacard",
        "name": "https://schema.org/name"
      }
    },
    "DisabledPersonParkingPlacardCredential":     "https://w3id.org/vc-dpp#DisabledPersonParkingPlacardCredential",
    "DisabledPersonParkingEntitlementCredential": "https://w3id.org/vc-dpp#DisabledPersonParkingEntitlementCredential"
  }
}
/* context-end */;
