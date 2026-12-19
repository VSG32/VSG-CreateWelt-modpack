# VSG-CreateWelt Modpack

Сборка CreateWelt для Minecraft 1.21.1 / NeoForge.

- `mods/` — клиентские и серверные моды сборки.
- `config/`, `defaultconfigs/`, `options.txt` — конфигурация по умолчанию.
- `modlist.json` — список модов для лаунчера (filename, sha1, size, source).
- `modpack.json` — манифест с SHA-256 каждого файла.

## v1.1.0

- `CustomSkinLoader_Universal-15.2` + `config/CustomSkinLoader/CustomSkinLoader.json`
  (skin-endpoint `https://createwelt.play.ski/skins/`, GameProfile и LocalSkin fallback).
- `vsg-cosmetics-1.0.0` — клиентские нимбы, крылья, корона и аура.
  Конфиг `config/vsg-cosmetics.json` обновляет лаунчер.
- Совместимый набор шейдеров: `sable-neoforge-1.21.1-2.0.6` с вложенным Veil 4.6.0,
  `sodium-neoforge-0.8.14`, `iris-neoforge-1.8.14-beta.1`. Конфликт Veil 4.3.2 снят.

## Релиз

```bash
git tag pack-v1.1.0
git push origin pack-v1.1.0
```

Workflow собирает `modpack.zip`, пересчитывает `modpack.json` и публикует
`modpack.zip`, `modpack.json`, `modlist.json` в GitHub Release.

Лаунчер скачивает `modpack.zip` из `releases/latest/download/modpack.zip`
и распаковывает его в `resources/modpack` при сборке релиза.
