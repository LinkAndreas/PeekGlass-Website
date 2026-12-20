#!/bin/zsh
# Screenshots of DemoPhone — an invented iOS app made only for the site — in every language, from
# the iOS Simulator. PeekGlass's demo mode then shows them in its device windows
# (scripts/capture/capture.sh), so the site shows real iOS rendering without anyone's real data.
#
#   tools/DemoPhone/capture.sh <simulator>=<kind> ...
#
# kind is iphone, ipad or duo (an iPhone Duo, unfolded). Example:
#
#   tools/DemoPhone/capture.sh 44447156-...=iphone 8C30453D-...=ipad
#
# The simulators must be booted (unfold the iPhone Duo first). Writes
# ~/Pictures/PeekGlassSite/<lang>/<kind>-<screen>.png: PeekGlass is sandboxed and reads pictures only
# from Pictures and Movies.
set -e
here=${0:A:h}
out=~/Pictures/PeekGlassSite
bundle=de.linkandreas.peekglass.site.DemoPhone

# The screens each kind of device shows.
typeset -A screens=(iphone "player activity inbox" ipad "activity" duo "player")
# iOS language codes, and the site's.
typeset -A site=(en en de de fr fr es es it it pt-BR pt-br nl nl ja ja ko ko zh-Hans zh ru ru)
typeset -A region=(en en_US de de_DE fr fr_FR es es_ES it it_IT pt-BR pt_BR nl nl_NL ja ja_JP ko ko_KR zh-Hans zh_CN ru ru_RU)

(cd $here && xcodegen generate -q)
first=${${1%%=*}}
xcodebuild build -project $here/DemoPhone.xcodeproj -scheme DemoPhone -destination "id=$first" \
  -derivedDataPath $here/build -quiet
app=$here/build/Build/Products/Debug-iphonesimulator/DemoPhone.app

# 9:41 on Tuesday 9 January (local time), as in Apple's own screenshots; the iPad shows the date too.
applet=$(python3 -c 'import datetime as d; print(d.datetime(2029, 1, 9, 9, 41).astimezone().astimezone(d.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z"))')

for target in $@; do
  sim=${target%%=*}
  kind=${target##*=}
  # Apple's status bar: 9:41 and a full battery that isn't charging. The clock follows the system
  # region, so the simulator runs in US English (with a 12-hour clock: "9:41", not "09:41"); the app
  # gets each language from its launch arguments.
  if [[ $(xcrun simctl spawn $sim defaults read -g AppleLocale 2>/dev/null) != en_US ]]; then
    xcrun simctl spawn $sim defaults write -g AppleLocale en_US
    xcrun simctl spawn $sim defaults write -g AppleLanguages -array en
    xcrun simctl shutdown $sim && xcrun simctl boot $sim && xcrun simctl bootstatus $sim -b >/dev/null
  fi
  xcrun simctl status_bar $sim override --time $applet --batteryState discharging --batteryLevel 100 \
    --cellularMode active --cellularBars 4 --wifiBars 3 --dataNetwork wifi
  xcrun simctl install $sim $app
  for lang in ${(k)site}; do
    mkdir -p $out/${site[$lang]}
    for screen in ${=screens[$kind]}; do
      xcrun simctl terminate $sim $bundle 2>/dev/null || true
      xcrun simctl launch $sim $bundle -screen $screen -AppleLanguages "($lang)" -AppleLocale ${region[$lang]} >/dev/null
      sleep 4
      xcrun simctl io $sim screenshot --type=png $out/${site[$lang]}/$kind-$screen.png >/dev/null 2>&1
    done
    echo "$kind $lang"
  done
  xcrun simctl terminate $sim $bundle 2>/dev/null || true
done
