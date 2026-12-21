# Arquitectura Tècnica i Serveis SL · GitHub Pages

## Publicar pas a pas
1. Descomprimeix el ZIP al teu ordinador.
2. Obre el repositori públic de GitHub.
3. A **Add file > Upload files**, puja **tots els fitxers** del ZIP, no el ZIP mateix. `index.html`, `style.css`, `site.js`, `config.js` i les imatges han de quedar a l'arrel del repositori.
4. Prem **Commit changes**.
5. A **Settings > Pages > Build and deployment** tria **Deploy from a branch**, **main**, **/(root)** i **Save**.
6. A la mateixa pantalla, obre l'adreça de Pages quan aparegui «Your site is live».
7. Revisa Inici, Projectes, Equip i Contacte en ordinador i mòbil.

## Què inclou
- Perfil d'Antoni Moreno i nou serveis del despatx.
- Dos models Sketchfab incrustats: M3 i M4.
- Dues imatges PNG de visualització 3D (no interactives), carregades des de l'arrel del repositori.
- Enllaços als dos notebooks Google Colab.

## Pendent per al lliurament complet
- Gràfics Plotly: els PNG no són interactius. Exporta els gràfics a HTML, desa'ls a l'arrel del repositori i configura les rutes a `graficM3` i `graficM4` dins `config.js`.
- Contacte: s’ha afegit el correu fictici facilitat per l’usuari, `atsarquitecuratenica@gamil.com`; substitueix-lo per un correu corporatiu real si vols rebre missatges.
- Verifica que els models Sketchfab siguin públics i els notebooks de Colab accessibles en mode lectura.
- Afegeix una pàgina per cada altre membre, si n'hi ha.

## Diagnosi d'errors
- Error 404: comprova que `index.html` és a l'arrel de `main` i revisa **Actions**.
- Sense estil o imatges: comprova que els fitxers referenciats a `index.html` siguin a l'arrel del repositori, juntament amb `style.css`.
- Sketchfab no carrega: revisa visibilitat pública, connexió i permisos d'incrustació.

## Galeria de projectes
S’ha afegit una galeria amb les dues imatges facilitades per l’usuari, M3 i M4. Es poden obrir ampliades i inclouen enllaços als models 3D de Sketchfab.

## Fotografies aportades
Tres fotografies originals afegides a Projectes, sota «Fotografies de l’estat actual». Sense atribució a M3 o M4 fins a confirmar a quin encàrrec pertanyen.

S’han afegit tres fotografies més del mur de pedra a la galeria de l’estat actual. No es fa diagnòstic estructural a partir de les fotografies.

Les fotografies 4, 5 i 6 del mur de pedra estan classificades dins del projecte M3. Les fotografies 1, 2 i 3 continuen a la galeria general.

Les fotografies 1, 2 i 3 de fusta i revestiments corresponen al projecte M4.
