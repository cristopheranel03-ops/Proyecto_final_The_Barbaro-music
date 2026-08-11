<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <!-- Plantilla raíz: recorre cada <producto> y genera una tarjeta -->
  <xsl:template match="/catalogo">
    <div class="grid grid--catalog">
      <xsl:for-each select="producto">
        <xsl:sort select="categoria"/>
        <article class="card product-card">
          <span class="card__index"><xsl:value-of select="@categoria"/></span>
          <h3><xsl:value-of select="nombre"/></h3>
          <p class="product-card__brand"><xsl:value-of select="marca"/></p>
          <p><xsl:value-of select="descripcion"/></p>
          <p class="product-card__price">
            RD$&#160;<xsl:value-of select="format-number(precio, '#,##0.00')"/>
          </p>
          <xsl:choose>
            <xsl:when test="estado = 'Disponible'">
              <span class="badge badge--ok"><xsl:value-of select="estado"/></span>
            </xsl:when>
            <xsl:otherwise>
              <span class="badge badge--low"><xsl:value-of select="estado"/></span>
            </xsl:otherwise>
          </xsl:choose>
        </article>
      </xsl:for-each>
    </div>
  </xsl:template>

</xsl:stylesheet>
