# Night Owl (opencode)

[![GitHub release](https://img.shields.io/github/v/release/maboch/vscode-nightowl?style=flat-square&color=82aaff)](https://github.com/maboch/vscode-nightowl/releases)
[![License: MIT](https://img.shields.io/badge/license-MIT-c792ea?style=flat-square)](LICENSE)
[![opencode nightowl](https://img.shields.io/badge/opencode-nightowl-7fdbca?style=flat-square)](https://opencode.ai)

A VS Code port of the **Night Owl** palette used by [opencode](https://opencode.ai)'s `nightowl`
theme. It keeps the familiar Night Owl look — deep navy background, soft blue functions, purple
keywords, warm yellow strings — and maps the main syntax roles the same way opencode does.

![Night Owl (opencode) preview](screenshots/preview.png)

## Palette

| Role | Color | Hex |
| --- | --- | --- |
| Background | ![](https://img.shields.io/badge/-011627-011627?style=flat-square) | `#011627` |
| Foreground | ![](https://img.shields.io/badge/-d6deeb-d6deeb?style=flat-square) | `#d6deeb` |
| Panel / status bar | ![](https://img.shields.io/badge/-0b253a-0b253a?style=flat-square) | `#0b253a` |
| Border / muted | ![](https://img.shields.io/badge/-5f7e97-5f7e97?style=flat-square) | `#5f7e97` |
| Comment | ![](https://img.shields.io/badge/-637777-637777?style=flat-square) | `#637777` |
| Keyword | ![](https://img.shields.io/badge/-c792ea-c792ea?style=flat-square) | `#c792ea` |
| Function | ![](https://img.shields.io/badge/-82aaff-82aaff?style=flat-square) | `#82aaff` |
| String | ![](https://img.shields.io/badge/-ecc48d-ecc48d?style=flat-square) | `#ecc48d` |
| Number / constant | ![](https://img.shields.io/badge/-f78c6c-f78c6c?style=flat-square) | `#f78c6c` |
| Type / class | ![](https://img.shields.io/badge/-c5e478-c5e478?style=flat-square) | `#c5e478` |
| Operator | ![](https://img.shields.io/badge/-7fdbca-7fdbca?style=flat-square) | `#7fdbca` |
| Error | ![](https://img.shields.io/badge/-ef5350-ef5350?style=flat-square) | `#ef5350` |

## Install

### From a GitHub release (recommended)

1. Download the latest `nightowl-opencode-*.vsix` from
   [Releases](https://github.com/maboch/vscode-nightowl/releases).
2. Install it from the command line:

   ```bash
   code --install-extension nightowl-opencode-1.0.0.vsix
   ```

   Or open VS Code → **Extensions** → `...` → **Install from VSIX...**.
3. Select the theme: **Ctrl/Cmd+K, Ctrl/Cmd+T** → **Night Owl (opencode)**.

To install on a remote machine (SSH, container, WSL), run the same command in the remote VS Code
environment or use **Install in SSH: host** / **Install in Dev Container** from the Extensions view.

### From source

```bash
git clone https://github.com/maboch/vscode-nightowl.git
cd vscode-nightowl
npm install
npm run package
code --install-extension nightowl-opencode-1.0.0.vsix
```

`npm run package:out` produces `nightowl-opencode.vsix` without the version in the filename.

## Match it with opencode

The VS Code theme is designed for opencode's dark `nightowl` theme. In opencode v2
(`~/.config/opencode/cli.json`):

```json
{
  "theme": {
    "name": "nightowl",
    "mode": "dark"
  }
}
```

For older opencode versions, set the theme in `opencode.json`:

```json
{
  "theme": "nightowl"
}
```

The extension uses the same core palette and role assignments as opencode's
`packages/tui/src/theme/assets/nightowl.json`:

- comments → `#637777` (italic)
- keywords → `#c792ea` (italic)
- functions → `#82aaff`
- variables and properties → `#d6deeb`
- strings → `#ecc48d`
- numbers, booleans and constants → `#f78c6c`
- types and classes → `#c5e478`
- operators → `#7fdbca`
- punctuation → `#d6deeb`

VS Code's semantic highlighting is enabled, so TypeScript, JavaScript, Python, Go, Rust, Java,
C# and other language servers that support it get the same mapping. TextMate rules cover the
rest.

## Development

The theme is a static JSON file, so no build step is needed while editing:

```
themes/nightowl-color-theme.json   # the theme
scripts/validate-theme.mjs         # JSON + color validation
```

Useful commands:

```bash
npm run validate       # validate the theme JSON and all color values
npm run package        # validate + build a versioned .vsix
npm run package:out    # build nightowl-opencode.vsix
```

To preview the extension during development, open this folder in VS Code and press **F5**
(**Run Extension**). Then choose **Night Owl (opencode)** in the extension development host.

## Credits

- **Night Owl** original theme and palette: [Sarah Drasner](https://github.com/sdras/night-owl-vscode-theme) (MIT).
- **opencode `nightowl` role mapping**: [anomalyco/opencode](https://github.com/anomalyco/opencode) (MIT).
- VS Code port: [Maciej Bochyński](https://github.com/maboch).

This project is not affiliated with opencode or with the original Night Owl theme.

## License

[MIT](LICENSE)

---

## Po polsku

**Night Owl (opencode)** to motyw VS Code odwzorowujący paletę i role składni z motywu
`nightowl` w opencode. Ciemne tło `#011627`, panel `#0b253a`, akcenty `#82aaff`, `#c792ea`
i `#7fdbca` — bez niespodzianek przy przełączaniu między edytorem a opencode.

Instalacja z pliku VSIX:

```bash
code --install-extension nightowl-opencode-1.0.0.vsix
```

Następnie **Ctrl/Cmd+K, Ctrl/Cmd+T** → **Night Owl (opencode)**. Plik VSIX pobierzesz z sekcji
[Releases](https://github.com/maboch/vscode-nightowl/releases). W opencode ustaw motyw
`nightowl` (tryb `dark`), aby oba środowiska wyglądały identycznie.
