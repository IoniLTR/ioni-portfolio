#!/bin/bash
set -e

DIR="public/images"

echo "Starting image optimization to WebP..."

# Read output of find properly into a while loop
find "$DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) -print0 | while IFS= read -r -d $'\0' img; do
    # Skip if it's already a .webp somehow
    if [[ "$img" == *.webp ]]; then
        continue
    fi
    
    # Extract extension and base filename
    ext="${img##*.}"
    base="${img%.*}"
    webp_version="${base}.webp"
    
    echo "======================================"
    echo "Converting '$img' to WebP..."
    
    # Pre-create empty files to safely handle spaces in paths
    touch "$webp_version"
    
    # Fallback to tr for lowercase
    ext_lower=$(echo "$ext" | tr '[:upper:]' '[:lower:]')
    
    if [[ "$ext_lower" == "png" ]]; then
       cwebp -q 85 -alpha_q 100 -m 6 "$img" -o "$webp_version" >/dev/null 2>&1 || true
    else
       cwebp -q 80 -m 6 "$img" -o "$webp_version" >/dev/null 2>&1 || true
    fi
    
    # Calculate sizes safely
    orig_size=$(wc -c < "$img" | tr -d ' ')
    new_size=$(wc -c < "$webp_version" | tr -d ' ')
    
    if [ -z "$new_size" ]; then
        new_size=0
    fi
    
    orig_kb=$(echo "scale=2; $orig_size / 1024" | bc)
    new_kb=$(echo "scale=2; $new_size / 1024" | bc)
    
    echo "Original: ${orig_kb} KB"
    echo "Optimized (WebP): ${new_kb} KB"
    
    # if cwebp failed, new_size is 0
    if [ "$new_size" -gt 0 ] && [ "$new_size" -lt "$orig_size" ] && [ "$new_size" -ne 0 ]; then
        echo "Gained space. Keeping WebP."
        rm "$img"
    else
        echo "WebP was larger or failed! Keeping original format."
        rm -f "$webp_version"
    fi
done

echo "Image optimization complete!"
