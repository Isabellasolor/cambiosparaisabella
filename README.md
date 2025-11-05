# Cambios Isabella - Sitio Web

Sitio web profesional para la compra y venta de divisas, desarrollado basándose en la estructura y diseño de Cambios Salvador Torres.

## Características

- **Página Principal**: Muestra las tasas del día para Pesos, Dólares y Euros con consulta de precios promedio
- **Nuestra Empresa**: Secciones de Normatividad, Políticas de Protección de Datos y SARLAFT-FPADM
- **Noticias**: Enlaces a sitios oficiales de información financiera y regulatoria
- **Contacto**: Formulario de contacto y información de contacto

## Estructura del Proyecto

```
Cambios Isabella/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos del sitio
├── js/
│   └── script.js       # Funcionalidad JavaScript
└── README.md           # Este archivo
```

## Funcionalidades

### Consulta de Precios
La página principal incluye una funcionalidad para consultar precios promedio de divisas. Actualmente utiliza valores simulados, pero está preparada para integrarse con APIs reales de casas de cambio en Colombia.

### Secciones Incluidas

1. **Normatividad**: Incluye información sobre:
   - Resoluciones del Banco de la República
   - Circular Externa de la Superintendencia Financiera
   - Ley 155 de 1959
   - Decreto 1735 de 2019
   - Resoluciones UIAF
   - Normatividad DIAN
   - Ley 1581 de 2012 (Protección de Datos)
   - Decreto 1377 de 2013

2. **Políticas de Protección de Datos**: Información completa sobre el manejo de datos personales conforme a la normatividad colombiana.

3. **SARLAFT-FPADM**: Información sobre el Sistema de Administración de Riesgo de Lavado de Activos y Financiamiento del Terrorismo.

## Información de Contacto

- **Dirección**: Cl 7 4-96 Nuevo Escobal
- **WhatsApp**: +57 311 875 6267
- **Correo**: grisbecebar@hotmail.com

## Enlaces de Noticias Incluidos

- Infolaft (https://www.infolaft.com/)
- UIAF (https://www.uiaf.gov.co/)
- DIAN (https://www.dian.gov.co/)
- Banco de la República (https://www.banrep.gov.co/es)
- El Tiempo (https://www.eltiempo.com/)
- Portafolio (https://www.portafolio.co/)

## Cómo Usar

1. Abra el archivo `index.html` en un navegador web moderno
2. Navegue por las diferentes secciones usando el menú superior
3. Use el botón "Actualizar Precios" para obtener las tasas del día
4. Use el botón flotante de WhatsApp para contacto directo

## Notas Técnicas

- El sitio es completamente responsive y se adapta a dispositivos móviles
- La funcionalidad de consulta de precios está preparada para integrarse con APIs reales
- Todos los enlaces externos se abren en una nueva pestaña
- El formulario de contacto redirige a WhatsApp con el mensaje prellenado

## Próximos Pasos (Opcional)

Para integrar con APIs reales de precios, puede considerar:
- API del Banco de la República
- Servicios de terceros como DolarSi o ExchangeRate API
- Scraping de múltiples casas de cambio para promedios

