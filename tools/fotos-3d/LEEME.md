# Fotos 3D provisionales

Las 6 fotos de `public/productos/` son renders 3D propios (three.js), no fotos de AliExpress.
Sirven de marcador de posición hasta tener las del proveedor.

Para sustituirlas: borra las de `public/productos/` y copia las tuyas con el mismo esquema de nombres
(`01-kit-casa-completo.jpg`, `02-puntas-ph2-magneticas.jpg`…). Las secciones de la descripción buscan
las fotos por palabra clave del nombre (`punta-antideslizante`, `puntas-ph2`, `apretar`, `kit-casa`,
`tacos-de-expansion`); si no encuentran una, usan la ilustración propia.

Regenerarlas: `npm i three && python3 -m http.server 4300` en esta carpeta, `python3 shoot.py` y `python3 compose.py`.
