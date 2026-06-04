#!/bin/bash
# =============================================================
# compress_assets.sh — Optimisation des assets du portfolio
# Prérequis : ffmpeg, cwebp (brew install ffmpeg webp)
# =============================================================

set -e
ROOT="$(cd "$(dirname "$0")" && pwd)/public"
BACKUP="$ROOT/.backup_originals"

echo "🗜️  Démarrage de la compression des assets..."
mkdir -p "$BACKUP"

# -----------------------------------------------------------
# 1. POLICES — TTF → WOFF2
# -----------------------------------------------------------
FONT_SRC="$ROOT/fonts/T1KoriumVF.ttf"
FONT_DST="$ROOT/fonts/T1KoriumVF.woff2"
if [ -f "$FONT_SRC" ] && [ ! -f "$FONT_DST" ]; then
  echo "🔤 Conversion police TTF → WOFF2..."
  # Utilise ffmpeg pour transmettre via pyftsubset si disponible, sinon on skip
  if command -v python3 &>/dev/null && python3 -c "import fonttools" 2>/dev/null; then
    python3 -m fonttools ttLib.woff2 compress "$FONT_SRC" -o "$FONT_DST"
    echo "   ✅ T1KoriumVF.woff2 créé ($(du -sh "$FONT_DST" | cut -f1))"
  else
    echo "   ⚠️  fonttools non installé — WOFF2 ignoré (pip install fonttools brotli)"
  fi
else
  echo "   ⏭️  Police déjà convertie ou source absente"
fi

# -----------------------------------------------------------
# 2. IMAGES LOURDES — Recompression WebP
# -----------------------------------------------------------
compress_webp() {
  local SRC="$1"
  local QUALITY="$2"
  local NAME
  NAME=$(basename "$SRC")
  if [ ! -f "$SRC" ]; then return; fi
  SIZE_BEFORE=$(du -sh "$SRC" | cut -f1)
  cp "$SRC" "$BACKUP/$NAME.orig" 2>/dev/null || true
  cwebp -q "$QUALITY" -mt -af "$SRC" -o "$SRC" 2>/dev/null
  SIZE_AFTER=$(du -sh "$SRC" | cut -f1)
  echo "   🖼️  $NAME: $SIZE_BEFORE → $SIZE_AFTER"
}

echo "🖼️  Compression des images WebP lourdes..."
compress_webp "$ROOT/images/io-face.webp" 70
compress_webp "$ROOT/images/alter-io-face.webp" 70
compress_webp "$ROOT/images/parcours/images/saint-jacques.webp" 72
compress_webp "$ROOT/images/parcours/images/alter-io-dos-puissance.webp" 75
compress_webp "$ROOT/images/projects/images/creation-robot-pikomino.webp" 78
compress_webp "$ROOT/images/projects/images/forum-interactif.webp" 78
compress_webp "$ROOT/images/projects/images/piwnica-molinie.webp" 78
compress_webp "$ROOT/images/projects/images/inflasys.webp" 78
compress_webp "$ROOT/images/projects/images/api-pokedex.webp" 78

# -----------------------------------------------------------
# 3. VIDÉOS PROJETS — Compression standard (GOP normal)
# -----------------------------------------------------------
compress_video() {
  local SRC="$1"
  local NAME
  NAME=$(basename "$SRC")
  local TMP="${SRC%.mp4}_compressed.mp4"
  if [ ! -f "$SRC" ]; then return; fi
  SIZE_BEFORE=$(du -sh "$SRC" | cut -f1)
  cp "$SRC" "$BACKUP/$NAME.orig" 2>/dev/null || true
  ffmpeg -y -i "$SRC" \
    -c:v libx264 -crf 26 -preset slow \
    -vf "scale='min(1280,iw)':-2" \
    -an \
    -movflags +faststart \
    -loglevel error \
    "$TMP"
  mv "$TMP" "$SRC"
  SIZE_AFTER=$(du -sh "$SRC" | cut -f1)
  echo "   🎬 $NAME: $SIZE_BEFORE → $SIZE_AFTER"
}

echo "🎬 Compression des vidéos projets..."
compress_video "$ROOT/images/projects/videos/piwnica-molinie.mp4"
compress_video "$ROOT/images/projects/videos/systeme-solaire-interactif.mp4"
compress_video "$ROOT/images/projects/videos/app-web-meteo.mp4"
compress_video "$ROOT/images/projects/videos/inflasys.mp4"
compress_video "$ROOT/images/projects/videos/forum-interactif.mp4"
compress_video "$ROOT/images/projects/videos/site-pronostic.mp4"
compress_video "$ROOT/images/projects/videos/api-pokedex.mp4"
compress_video "$ROOT/images/projects/videos/site-php-collab.mp4"
compress_video "$ROOT/images/projects/videos/gestionnaire-conges.mp4"
compress_video "$ROOT/images/projects/videos/creation-robot-pikomino.mp4"

# -----------------------------------------------------------
# 4. VIDÉO PARCOURS — Optimisation scroll-scrubbing
#    ⚠️ -g 1 maintenu pour préserver le scrubbing fluide
# -----------------------------------------------------------
PARCOURS_SRC="$ROOT/images/parcours/video/parcours.mp4"
if [ -f "$PARCOURS_SRC" ]; then
  echo "🎬 Compression parcours.mp4 (scrubbing — keyframes préservés)..."
  SIZE_BEFORE=$(du -sh "$PARCOURS_SRC" | cut -f1)
  TMP="${PARCOURS_SRC%.mp4}_compressed.mp4"
  cp "$PARCOURS_SRC" "$BACKUP/parcours.mp4.orig" 2>/dev/null || true
  ffmpeg -y -i "$PARCOURS_SRC" \
    -c:v libx264 -crf 24 -preset slow \
    -g 1 \
    -vf "scale='min(1280,iw)':-2" \
    -an \
    -movflags +faststart \
    -loglevel error \
    "$TMP"
  mv "$TMP" "$PARCOURS_SRC"
  SIZE_AFTER=$(du -sh "$PARCOURS_SRC" | cut -f1)
  echo "   ✅ parcours.mp4: $SIZE_BEFORE → $SIZE_AFTER (keyframes préservés)"
fi

# -----------------------------------------------------------
# 5. POSTER pour la vidéo parcours (première frame)
# -----------------------------------------------------------
POSTER_DST="$ROOT/images/parcours/video/parcours-poster.webp"
if [ -f "$PARCOURS_SRC" ] && [ ! -f "$POSTER_DST" ]; then
  echo "🖼️  Génération du poster parcours..."
  TMP_PNG="/tmp/parcours_poster_tmp.png"
  ffmpeg -y -i "$PARCOURS_SRC" -vframes 1 -q:v 2 "$TMP_PNG" -loglevel error
  cwebp -q 80 "$TMP_PNG" -o "$POSTER_DST" 2>/dev/null
  rm -f "$TMP_PNG"
  echo "   ✅ parcours-poster.webp créé ($(du -sh "$POSTER_DST" | cut -f1))"
fi

# -----------------------------------------------------------
# 6. RÉSUMÉ
# -----------------------------------------------------------
echo ""
echo "✅ Compression terminée !"
echo "   Originaux sauvegardés dans : $BACKUP"
echo "   Tu peux supprimer ce dossier une fois les tests validés."
echo ""
echo "📋 Prochaine étape : git add . && git push origin main"
