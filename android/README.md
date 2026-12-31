# FluxGrid for Android

The Android app bundles the game in this repository and serves its assets locally in a WebView. The account, leaderboard and wallet features still use the network. The app targets Android 16 and supports Android 8.0 and later.

## Build from the repository root

Install Bash, Python 3, Java 17 or later, Android SDK Platform 36, Build Tools 36.0.0 and smali 2.5.2. Set `ANDROID_HOME` to the SDK directory. Use the `smali` command on your PATH or set `SMALI_CLASSPATH` to the smali jar and its dependencies.

```sh
bash android/build.sh
```

The unsigned package is written to `android/output/FluxGrid-unsigned.apk`. To generate an installable package, set `FLUXGRID_KEYSTORE` to the absolute path of your private signing keystore and run the same command. The alias defaults to `fluxgrid`. Set `FLUXGRID_KEY_ALIAS` if needed. The signer prompts for the password and writes `android/output/FluxGrid.apk`. Keep the signing material outside the repository. Use the original signing key for upgrades.

Version 1.3.6 (build 19) uses the Play Console package ID `com.fluxgrid.cyfurgame.com`. This is a separate Android app identity from earlier Player builds (`io.github.novabyteondot.fluxgrid.player`) and installs as a separate app. The Phantom return scheme follows the manifest package ID.

## Source layout

- `native/` contains the Android activity, WebView clients, asset loader and Phantom callback handling in smali, the assembly source for the packaged DEX.
- `GameMusic.smali` plays the bundled theme during gameplay. The page supplies a volume percentage. Android pauses playback in the background and reacquires audio focus on return.
- `android.js` handles Back and tells the native display client when the title, menu or board is visible. The title stays upright, the menu rotates and gameplay uses landscape.
- `AndroidManifest.xml` declares the application ID, version, orientation support and wallet return path. The launcher icon and themes are in `res/`.
- `assets.list` selects the shared game files. Add new game assets here when needed. `package.py` adapts browser navigation and callback URLs for Android and writes the byte counts used by the local asset loader.

## Final sequence

The final sector, seven-second black screen, credits and hallway scene play as one continuous movie. The player fades to white and offers **Return home** at the end.

Keep both `sectors/finale-136.part1` and `sectors/finale-136.part2` in the checkout. The browser joins them before playback. The Android packager joins and verifies them when building the app, then writes one local `sectors/finale.mp4`. The standalone credits and epilogue files remain available for older browser clients.
