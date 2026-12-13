# Font sources and licences

All fonts are SIL OFL-1.1; licence texts sit next to this file.

| Font | Upstream | Version | Asset used |
| --- | --- | --- | --- |
| JetBrains Mono Nerd Font Mono | https://github.com/JetBrains/JetBrainsMono (Nerd Fonts patch) | existing TTFs | unchanged |
| Iosevka | https://github.com/be5invis/Iosevka | v34.9.2 | `PkgWebFont-Unhinted-Iosevka-34.9.2.zip` -> `WOFF2-Unhinted/Iosevka-{Regular,Bold,Italic}.woff2` |
| Maple Mono | https://github.com/subframe7536/maple-font | v7.9 | `MapleMono-Woff2.zip` -> `MapleMono-{Regular,Bold,Italic}.ttf.woff2` (non-NF, non-CN) |

Iosevka and Maple Mono are the plain (non-Nerd-Font) builds; the site uses no private-use glyphs.
The unhinted Iosevka web package was used instead of the hinted one (smaller; hinting is irrelevant for web rendering).

## Subset command

Run once per file (IN = upstream woff2, OUT = `src/fonts/<Name>.woff2`). `U+2265` is the only
non-ASCII character in `src` outside the listed ranges (found by scanning `src/**/*.{ts,tsx,css}`).

```
uvx --from 'fonttools[woff]' pyftsubset IN.woff2 --flavor=woff2 --layout-features='*' \
  --unicodes='U+0000-00FF,U+2000-206F,U+2190-21FF,U+2500-257F,U+2265' --output-file=OUT.woff2
```
