#!/bin/zsh
# Captures the app's windows for the site, in every language, from PeekGlass's demo mode (no iPhone
# needed). The device windows show DemoPhone, an invented iOS app (tools/DemoPhone): run
# tools/DemoPhone/capture.sh first, which leaves its screenshots in ~/Pictures/PeekGlassSite.
# Needs a built app (in the PeekGlass repository: NO_OPEN=1 ./build.sh) and Screen Recording
# permission for the terminal. Quits PeekGlass while it runs.
#
#   scripts/capture/capture.sh ~/Development/Swift/PeekGlass/build/PeekGlass.app [lang ...]
#
# Writes content/screenshots/<lang>/:
#   phone-<screen>.webp       DemoPhone's iPhone screens themselves, for the hero's iPhone
#   mirror-<screen>.webp      the iPhone window (titanium) for the hero with each DemoPhone screen
#   finish-<finish>.webp      the iPhone window in each of the eight finishes
#   ipad.webp, duo.webp       the iPad Pro and the unfolded iPhone Duo (if their screenshots exist)
#   settings-<tab>-<appearance>.webp, welcome-<appearance>.webp
# then run `BEZELS=/Volumes npm run images`.
set -e
app=${1:?path to PeekGlass.app}
shift
here=${0:A:h}
out=${here:h:h}/content/screenshots
phone=~/Pictures/PeekGlassSite
tool=$(mktemp -d)/winids
swiftc -O -o $tool $here/winids.swift

# The app's language codes, and the site's.
typeset -A site=(en en de de fr fr es es it it pt-BR pt-br nl nl ja ja ko ko zh-Hans zh ru ru)
langs=(${@:-${(k)site}})
finishes=(dark light titanium gold blue orange sage lavender)

# Settings as JSON in the stored format; launch arguments are property lists, so it goes in quoted.
prefs() {
  local json="{\"frame\":\"$1\",\"captureStyle\":{\"background\":{\"kind\":\"gradient\",\"preset\":\"sunset\"},\"padding\":0.12,\"shadow\":true,\"aspect\":\"portrait\"},\"fullScreenBackground\":{\"kind\":\"gradient\",\"preset\":\"dusk\"}}"
  print -r -- "\"${json//\"/\\\"}\""
}

# launch <lang> <args...>: starts the app in that language and waits for its windows.
launch() {
  local lang=$1; shift
  pkill -x PeekGlass || true
  sleep 0.7
  open -n $app --args -AppleLanguages "($lang)" -AppleLocale $lang "$@"
  sleep 3.5
}

# device <file>: the largest window, without its shadow (-o): it floats on whatever the page puts behind it.
device() {
  local id=$($tool PeekGlass | sort -t$'\t' -k3 -n | tail -1 | cut -f1)
  screencapture -x -o -l $id $1
}

for lang in $langs; do
  code=${site[$lang]}
  dir=$out/$code
  shots=$phone/$code
  mkdir -p $dir
  [[ -f $shots/iphone-inbox.png ]] || { echo "No DemoPhone screenshots in $shots — run tools/DemoPhone/capture.sh"; exit 1; }

  for screen in player activity inbox; do
    cp $shots/iphone-$screen.png $dir/phone-$screen.png
    launch $lang -PeekGlassDemo YES -PeekGlassDemoScreen $shots/iphone-$screen.png -PeekGlassDemoPreferences "$(prefs titanium)"
    device $dir/mirror-$screen.png
  done
  for finish in $finishes; do
    launch $lang -PeekGlassDemo YES -PeekGlassDemoScreen $shots/iphone-activity.png -PeekGlassDemoPreferences "$(prefs $finish)"
    device $dir/finish-$finish.png
  done
  for kind in ipad duo; do
    file=($shots/$kind-*.png(N))
    (( $#file )) || continue
    launch $lang -PeekGlassDemo YES -PeekGlassDemoScreen $file[1] -PeekGlassDemoPreferences "$(prefs titanium)"
    device $dir/$kind.png
  done

  for appearance in light dark; do
    for tab in captures appearance general; do
      launch $lang -PeekGlassDemo YES -PeekGlassDemoScreen $shots/iphone-inbox.png -PeekGlassDemoAppearance $appearance \
        -PeekGlassDemoSettings YES -settings.tab $tab -PeekGlassDemoPreferences "$(prefs titanium)"
      $tool PeekGlass | while IFS=$'\t' read id w h title; do
        [[ $title == iPhone* ]] || screencapture -x -l $id $dir/settings-$tab-$appearance.png
      done
    done
    # The welcome window, as a first-time user sees it.
    launch $lang -PeekGlassDemo YES -PeekGlassDemoOnboarding YES -onboarding.welcomed NO -PeekGlassDemoAppearance $appearance
    screencapture -x -l $($tool PeekGlass | head -1 | cut -f1) $dir/welcome-$appearance.png
  done
  echo "$code done"
done
pkill -x PeekGlass || true
node $here/to-webp.mjs $out
