#!/bin/bash
set -e

DIRS=("public/images/projects/videos" "public/images/parcours/video")

echo "Starting optimization..."

for dir in "${DIRS[@]}"; do
  if [ -d "$dir" ]; then
    echo "Processing directory: $dir"
    for file in "$dir"/*.mp4; do
      if [ -f "$file" ]; then
        if [[ "$file" == *"_optimized.mp4" ]] || [[ "$file" == *".tmp.mp4" ]]; then
          continue
        fi
        
        filename=$(basename "$file")
        echo "======================================"
        echo "Optimizing $filename..."
        
        ffmpeg -y -v warning -i "$file" -c:v libx264 -preset fast -crf 28 -an -vf "scale='min(800,iw)':-2,format=yuv420p" "${file}.tmp.mp4" </dev/null
        
        orig_size_bytes=$(wc -c < "$file")
        new_size_bytes=$(wc -c < "${file}.tmp.mp4")
        
        orig_mb=$(echo "scale=2; $orig_size_bytes / 1048576" | bc)
        new_mb=$(echo "scale=2; $new_size_bytes / 1048576" | bc)
        
        echo "Original: ${orig_mb} MB"
        echo "Optimized: ${new_mb} MB"
        
        if [ "$new_size_bytes" -lt "$orig_size_bytes" ]; then
           mv "${file}.tmp.mp4" "$file"
           echo "Replaced with optimized version!"
        else
           rm "${file}.tmp.mp4"
           echo "Original was smaller, kept original."
        fi
      fi
    done
  fi
done
echo "Video optimization complete!"
