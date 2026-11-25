"use client";

import { useEffect } from "react";
import "swagger-ui-dist/swagger-ui.css";

export default function Docs() {
  useEffect(() => {
    let cancelled = false;

    async function initializeSwagger() {
      const SwaggerUiBundle = (await import("swagger-ui-dist")).SwaggerUIBundle;

      if (cancelled) return;

      SwaggerUiBundle({ url: "/api/swagger", dom_id: "#swagger-ui" });
    }

    initializeSwagger();

    return () => {
      cancelled = true;
    };
  });

  return <div id="swagger-ui" />;
}
