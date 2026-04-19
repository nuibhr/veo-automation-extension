#!/bin/bash

# Create simple PNG icons using ImageMagick
mkdir -p images

# Create 16x16 icon
convert -size 16x16 xc:none \
  -fill '#667eea' -draw "circle 8,8 8,2" \
  images/icon-16.png

# Create 48x48 icon
convert -size 48x48 xc:none \
  -fill '#667eea' -draw "circle 24,24 24,6" \
  images/icon-48.png

# Create 128x128 icon
convert -size 128x128 xc:none \
  -fill '#667eea' -draw "circle 64,64 64,16" \
  images/icon-128.png

echo "✅ Icons created"
