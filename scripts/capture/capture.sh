#!/bin/zsh
# Captures the app's windows for the site, in every language and appearance, from PeekGlass's demo
# mode (no iPhone needed). Needs a built app (in the PeekGlass repository: NO_OPEN=1 ./build.sh) and
# Screen Recording permission for the terminal. Quits PeekGlass while it runs.
#
#   scripts/capture/capture.sh ~/Development/Swift/PeekGlass/build/PeekGlass.app
#
# Writes content/screenshots/<lang>/{mirror,settings-<tab>}-<light|dark>.webp; then run
# `BEZELS=/Volumes npm run images`.
set -e
app=${1:?path to PeekGlass.app}
here=${0:A:h}
out=${here:h:h}/content/screenshots
tool=$(mktemp -d)/winids
swiftc -O -o $tool $here/winids.swift

# The app's language codes, and the site's.
typeset -A site=(en en de de fr fr es es it it pt-BR pt-br nl nl ja ja ko ko zh-Hans zh ru ru)
# The settings the mockups show: titanium frame, sunset capture background, dusk full-screen background.
json='{"frame":"titanium","captureStyle":{"background":{"kind":"gradient","preset":"sunset"},"padding":0.12,"shadow":true,"aspect":"portrait"},"fullScreenBackground":{"kind":"gradient","preset":"dusk"}}'
# Launch arguments are parsed as property lists, so the JSON goes in as a quoted string.
prefs="\"${json//\"/\\\"}\""

for lang in ${(k)site}; do
  dir=$out/${site[$lang]}
  mkdir -p $dir
  for appearance in light dark; do
    for tab in captures appearance general; do
      pkill -x PeekGlass || true
      sleep 0.7
      open -n $app --args -PeekGlassDemo "iPhone 17 Pro" -AppleLanguages "($lang)" -AppleLocale $lang \
        -PeekGlassDemoAppearance $appearance -PeekGlassDemoSettings YES -settings.tab $tab \
        -PeekGlassDemoPreferences $prefs
      sleep 3.5
      $tool PeekGlass | while IFS=$'\t' read id w h title; do
        if [[ $title == "iPhone 17 Pro" ]]; then
          # The device window has no shadow (-o): it floats on whatever the page puts behind it.
          [[ $tab == captures ]] && screencapture -x -o -l $id $dir/mirror-$appearance.png
        else
          screencapture -x -l $id $dir/settings-$tab-$appearance.png
        fi
      done
    done
  done
done
pkill -x PeekGlass || true
node $here/to-webp.mjs $out
