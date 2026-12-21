# Arquitectura Tècnica i Serveis SL · GitHub Pages

## Publicar pas a pas
1. Descomprimeix el ZIP al teu ordinador.
2. Obre el repositori públic de GitHub.
3. A **Add file > Upload files**, puja **tots els fitxers i carpetes** del ZIP, no el ZIP mateix. `index.html` ha de quedar a l'arrel del repositori, al costat de `style.css`, `.nojekyll`, `assets/` i `equip/`.
4. Prem **Commit changes**.
5. A **Settings > Pages > Build and deployment** tria **Deploy from a branch**, **main**, **/(root)** i **Save**.
6. A la mateixa pantalla, obre l'adreça de Pages quan aparegui «Your site is live».
7. Revisa Inici, Projectes, Equip i Contacte en ordinador i mòbil.

## Què inclou
- Perfil d'Antoni Moreno i nou serveis del despatx.
- Dos models Sketchfab incrustats: M3 i M4.
- Dues imatges PNG de visualització 3D (no interactives).
- Enllaços als dos notebooks Google Colab.

## Pendent per al lliurament complet
- Galeria IA: els tres espais encara són marcadors; afegeix-hi les imatges reals.
- Gràfics Plotly: els PNG no són interactius. Exporta els gràfics a HTML i afegeix-los a `assets/` amb iframes a `index.html`.
- Contacte: afegeix només un correu corporatiu públic, si en tens.
- Verifica que els models Sketchfab siguin públics i els notebooks de Colab accessibles en mode lectura.
- Afegeix una pàgina per cada altre membre, si n'hi ha.

## Diagnosi d'errors
- Error 404: comprova que `index.html` és a l'arrel de `main` i revisa **Actions**.
- Sense estil o imatges: comprova les carpetes `assets/`, `equip/` i el fitxer `style.css`.
- Sketchfab no carrega: revisa visibilitat pública, connexió i permisos d'incrustació.
