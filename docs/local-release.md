# Local Release Validation

Validate the macOS release flow locally before moving the same values into GitHub Actions. Windows is built in GitHub Actions on `windows-latest`.

## 1. Prepare local secrets

Copy the template:

```bash
cp .env.release.local.example .env.release.local
```

Fill every value in `.env.release.local`.

## 2. Run local validation

```bash
scripts/release-local-macos.sh
```

The script will:

- load `.env.release.local`
- import the Developer ID certificate into a temporary keychain
- verify version alignment across release files
- confirm the requested codesigning identity exists
- verify `notarytool` is available
- run `bun x tauri build --bundles app,dmg --ci`
- re-sign nested vendored executables that ship inside `Resources/vendor`
- notarize and staple the macOS app bundle

## 3. What to check after the build

- `src-tauri/target/release/bundle/dmg/`
- `src-tauri/target/release/bundle/macos/`
- the updater bundle (`Helmor.app.tar.gz`) and signature (`.sig`)

`latest.json` is not produced by the local `tauri build` command. Helmor publishes
that file in GitHub Actions through the official `tauri-action`, which uses the
generated updater bundle and signature to create the GitHub Releases metadata.

## 4. Move to GitHub Actions after local success

After the local build succeeds, copy the same values into the GitHub repository secrets described in [release-secrets.md](./release-secrets.md).

## 5. Windows (NSIS)

The Windows x64 NSIS installer is not built by the local macOS validation script.
It is only built at release time by the **publish** workflow (`publish.yml` →
`build-and-publish-windows` job), which produces:

- `src-tauri/target/release/bundle/nsis/*-setup.exe`

The **Windows** workflow (`windows.yml`) runs typecheck, unit tests, and doctests
on every PR but does not build the NSIS installer. There is no PR-time CI
validation of the NSIS build process.

macOS publishes the signed updater manifest (`latest.json`) via `publish.yml`.

## 6. Linux (AppImage, deb, rpm)

The Linux x64 bundles are built at release time by the **publish** workflow
(`publish.yml` → `build-and-publish-linux` job on `ubuntu-24.04`), which runs
`tauri build --bundles appimage,deb,rpm` and produces:

- `src-tauri/target/release/bundle/appimage/*.AppImage`
- `src-tauri/target/release/bundle/deb/*.deb`
- `src-tauri/target/release/bundle/rpm/*.rpm`
- `SHA256SUMS-linux-x86_64.txt` uploaded next to them

The job runs only after the macOS matrix publishes the release, so
`gh release upload` always finds it. The environment this notarized macOS flow
cannot check — WebKit 4.1 headers, the Fedora package names, and the
`libcrypt.so.1` gap that only Electron's `fpm` hits (Tauri's `.deb` builds
without it) — is in
[linux-build-dependencies.md](./linux-build-dependencies.md).

The AppImage step is the one that fails locally on Fedora 44, not the `.deb` or
the `.rpm`: linuxdeploy bundles its own `strip`, which is too old for the
`.relr.dyn` sections in F44's system libraries (`Strip call failed … unknown
type [0x13] section '.relr.dyn'`). Rerun that bundle with the strip step
disabled:

```sh
STRIP=true APPIMAGE_EXTRACT_AND_RUN=1 bun run tauri build --bundles appimage
```

The `ubuntu-24.04` CI job does not hit it.
