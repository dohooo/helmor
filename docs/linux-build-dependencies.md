# Linux build dependencies

The `.github/workflows/publish.yml` Linux job builds on `ubuntu-24.04` and
uploads `Helmor-<version>-x86_64.AppImage`, `Helmor_<version>_amd64.deb` and
`Helmor-<version>-1.x86_64.rpm` plus `SHA256SUMS-linux-x86_64.txt`.

## What CI installs (Ubuntu 24.04)

```sh
sudo apt-get install -y --no-install-recommends \
  libwebkit2gtk-4.1-dev \
  libgtk-3-dev \
  librsvg2-dev \
  patchelf
```

That is deliberately smaller than Tauri's full Ubuntu prerequisite list:
`libwebkit2gtk-4.1-dev` already pulls `libsoup-3.0-dev`; Helmor's `tauri`
crate has no `tray-icon` feature, so `libayatana-appindicator3-dev` is never
linked; no Rust crate in the tree uses OpenSSL (`openssl-sys` is not in
`Cargo.lock`), so `libssl-dev` is not needed; and `file`, `curl` and `wget`
already ship on the GitHub runner image. Add the appindicator package back the
day a tray or a shortcut plugin that needs it lands in `src-tauri/Cargo.toml`.

Host toolchain: Rust stable (`dtolnay/rust-toolchain`) and Bun 1.3.2 (the
project's `packageManager`), installed by `.github/actions/setup-js`. The
bundled Node runtime and every companion CLI are staged by
`scripts/prepare-sidecar.mjs`, not installed on the runner.

## Fedora packages with no Ubuntu counterpart

Fedora does not ship the Ubuntu names, so translating the list is not a rename:
several Fedora packages only exist as `-devel` splits, and the appindicator
implementation differs.

| Fedora 44 package | Ubuntu 24.04 package | `pkg-config` name | Why it differs on Fedora |
|---|---|---|---|
| `webkit2gtk4.1-devel` | `libwebkit2gtk-4.1-dev` | `webkit2gtk-4.1` | Fedora keeps the `4.1` in the package name; pulling it also installs `javascriptcoregtk4.1-devel`. |
| `gtk3-devel` | `libgtk-3-dev` | `gtk+-3.0` | Fedora's `gtk3-devel` does **not** pull `glib2-devel` or the font/cairo headers on a minimal install. Install `glib2-devel`, `cairo-devel`, `pango-devel`, `gdk-pixbuf2-devel`, `atk-devel`, `harfbuzz-devel` and `fontconfig-devel` explicitly. |
| `libappindicator-gtk3-devel` | `libayatana-appindicator3-dev` | `ayatana-appindicator3-0.1` | Fedora ships the original libappindicator; Ubuntu ships the Ayatana fork. Both expose the same `pkg-config` name Tauri's tray feature looks up. Helmor does not enable that feature, so the CI jobs skip both; install it only when a tray lands. |
| `librsvg2-devel` | `librsvg2-dev` | `librsvg-2.0` | Same library, different package split. |
| `patchelf` | `patchelf` | — | Same name, but Fedora's AppImage tooling also needs `file` and `xz`. |
| `openssl-devel` | `libssl-dev` | `openssl` | Same library; Fedora names the development package after the library. |
| `libsoup3-devel` | `libsoup-3.0-dev` | `libsoup-3.0` | Fedora keeps the `3` in the package name. |
| `glib2-devel` | `libglib2.0-dev` | `glib-2.0` | Pulled by `libgtk-3-dev` on Ubuntu; **not** pulled by `gtk3-devel` on Fedora. |

Total on Fedora 44 (verified while building on this machine):

```sh
sudo dnf install -y \
  glib2-devel gtk3-devel webkit2gtk4.1-devel \
  librsvg2-devel patchelf
```

`libsoup3-devel` comes in with `webkit2gtk4.1-devel`, `openssl-devel` is only
needed once `openssl-sys` enters `Cargo.lock`, and
`libappindicator-gtk3-devel` only once the `tray-icon` feature is enabled.

That transaction installs 84 packages (about 22 MiB of downloads, 128 MiB on
disk) because `webkit2gtk4.1-devel` pulls the WebKit, ICU, X11 and Wayland
headers. On Ubuntu the same set is five `-dev` packages plus `patchelf`.

## Symptom table

| Without it | Error |
|---|---|
| `glib2-devel` | `Could not find glib-2.0.pc` / `pkg-config` cannot find `glib-2.0` |
| `gtk3-devel` | `Could not find gtk+-3.0.pc` |
| `webkit2gtk4.1-devel` | `Could not find webkit2gtk-4.1.pc` |
| `libsoup3-devel` | `libsoup-3.0` not found by `soup3-sys` |
| `patchelf` | AppImage bundling cannot patch the ELF interpreter |
| Rust `sccache` wrapper | `could not execute process 'sccache rustc -vV'` when `RUSTC_WRAPPER` is set but sccache is absent |

## Fedora-only notes

- Fedora 44 ships **no `libcrypt.so.1`**, but Helmor's `.deb` is unaffected:
  Tauri builds it with the Rust `ar`/`tar` crates, and the `.deb` here was
  produced on Fedora 44 without `libxcrypt-compat`. The failure only hits
  Electron's Ruby `fpm` (for example Wink), which loads `libcrypt.so.1` at
  runtime (`error while loading shared libraries: libcrypt.so.1`);
  `libxcrypt-compat` provides it for that case.
- Fedora's `rustc` is a distribution package (`/usr`), so `rustup target add`
  is unavailable and cross-targets must come from the distro
  (`rust-std-static-*`).
- The first Linux build on a clean machine also needs Node ≥24 for the build
  scripts (Bun runs them, but `node` is still on `PATH`) and `tar`/`xz` for the
  staged vendor archives.
