#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
sdk=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}
tools=${BUILD_TOOLS:-"$sdk/build-tools/35.0.0"}
platform=${ANDROID_JAR:-"$sdk/platforms/android-35/android.jar"}
if [[ ! -x "$tools/aapt2" || ! -f "$platform" ]]; then
  echo "Install Android SDK Platform 35 and Build Tools 35.0.0 or set BUILD_TOOLS and ANDROID_JAR." >&2
  exit 1
fi
mkdir -p build output
if [[ -n "${SMALI_CLASSPATH:-}" ]]; then
  compiler=(java -cp "$SMALI_CLASSPATH" org.jf.smali.Main)
else
  compiler=(smali)
fi
"${compiler[@]}" assemble -a 26 -o build/classes.dex native
"$tools/aapt2" compile --dir res -o build/compiled.zip
"$tools/aapt2" link -I "$platform" --manifest AndroidManifest.xml -o build/base.apk build/compiled.zip
python3 package.py
"$tools/zipalign" -p -f 4 build/package.apk output/FluxGrid-unsigned.apk
if [[ -z "${FLUXGRID_KEYSTORE:-}" ]]; then
  echo "Built output/FluxGrid-unsigned.apk. Sign it before installing."
  exit 0
fi
"$tools/apksigner" sign --ks "$FLUXGRID_KEYSTORE" --ks-key-alias "${FLUXGRID_KEY_ALIAS:-fluxgrid}" \
  --v4-signing-enabled false --out output/FluxGrid.apk output/FluxGrid-unsigned.apk
"$tools/apksigner" verify output/FluxGrid.apk
echo "Built output/FluxGrid.apk"
