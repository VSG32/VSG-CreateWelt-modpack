# VSG-CreateWelt Modpack

Сборка CreateWelt для Minecraft 1.21.1 / NeoForge.

- `mods/` — клиентские и серверные моды сборки.
- `config/`, `defaultconfigs/`, `options.txt` — конфигурация по умолчанию.
- `modlist.json` — список модов для лаунчера (filename, sha1, size, source).
- `modpack.json` — манифест с SHA-256 каждого файла.

## Релиз

```bash
git tag pack-v1.0.0
git push origin pack-v1.0.0
```

Workflow собирает `modpack.zip`, пересчитывает `modpack.json` и публикует
`modpack.zip`, `modpack.json`, `modlist.json` в GitHub Release.

Лаунчер скачивает `modpack.zip` из `releases/latest/download/modpack.zip`
и распаковывает его в `resources/modpack` при сборке релиза.
