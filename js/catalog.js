// catalog.js — carga datos.xml, lo transforma con catalogo.xsl (XSLTProcessor)
// e inserta el resultado dentro de #catalog-output en catalog.html.
document.addEventListener("DOMContentLoaded", async () => {
  const output = document.getElementById("catalog-output");
  if (!output) return;

  try {
    const [xmlText, xslText] = await Promise.all([
      fetch("data/datos.xml").then((r) => {
        if (!r.ok) throw new Error("No se pudo cargar datos.xml");
        return r.text();
      }),
      fetch("data/catalogo.xsl").then((r) => {
        if (!r.ok) throw new Error("No se pudo cargar catalogo.xsl");
        return r.text();
      }),
    ]);

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "application/xml");
    const xslDoc = parser.parseFromString(xslText, "application/xml");

    checkParserError(xmlDoc, "datos.xml");
    checkParserError(xslDoc, "catalogo.xsl");

    if (window.XSLTProcessor) {
      // Ruta preferida: transformación XSLT nativa del navegador
      const xsltProcessor = new XSLTProcessor();
      xsltProcessor.importStylesheet(xslDoc);
      const resultFragment = xsltProcessor.transformToFragment(xmlDoc, document);
      output.innerHTML = "";
      output.appendChild(resultFragment);
    } else {
      // Alternativa manual para navegadores sin soporte de XSLTProcessor
      output.innerHTML = renderFallback(xmlDoc);
    }

    buildStockTable(xmlDoc);
  } catch (err) {
    output.innerHTML = `<p class="form-status is-visible is-error">
      No se pudo generar el catálogo dinámico: ${err.message}
    </p>`;
    console.error(err);
  }
});

function checkParserError(doc, label) {
  const errorNode = doc.querySelector("parsererror");
  if (errorNode) {
    throw new Error(`Error al analizar ${label}`);
  }
}

// Genera las tarjetas manualmente si el navegador no soporta XSLTProcessor
function renderFallback(xmlDoc) {
  const productos = Array.from(xmlDoc.getElementsByTagName("producto"));
  return `<div class="grid grid--catalog">${productos
    .map((p) => {
      const get = (tag) => p.getElementsByTagName(tag)[0]?.textContent ?? "";
      const estado = get("estado");
      const badgeClass = estado === "Disponible" ? "badge--ok" : "badge--low";
      return `
      <article class="card product-card">
        <span class="card__index">${p.getAttribute("categoria")}</span>
        <h3>${get("nombre")}</h3>
        <p class="product-card__brand">${get("marca")}</p>
        <p>${get("descripcion")}</p>
        <p class="product-card__price">RD$ ${Number(get("precio")).toLocaleString("es-DO", {
          minimumFractionDigits: 2,
        })}</p>
        <span class="badge ${badgeClass}">${estado}</span>
      </article>`;
    })
    .join("")}</div>`;
}

// Construye la tabla accesible de existencias a partir del mismo XML
function buildStockTable(xmlDoc) {
  const tbody = document.getElementById("stock-table-body");
  if (!tbody) return;

  const productos = Array.from(xmlDoc.getElementsByTagName("producto"));
  tbody.innerHTML = productos
    .map((p) => {
      const get = (tag) => p.getElementsByTagName(tag)[0]?.textContent ?? "";
      return `
      <tr>
        <th scope="row">${p.getAttribute("id")}</th>
        <td>${get("nombre")}</td>
        <td>${p.getAttribute("categoria")}</td>
        <td>${get("stock")}</td>
        <td>${get("estado")}</td>
      </tr>`;
    })
    .join("");
}
