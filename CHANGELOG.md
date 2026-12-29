# Changelog

## 0.1.11 (2026-12-29)

- 扩展兼容范围，新增 Cordis 4.3.1-alpha.1、Schemastery 3.21.1-alpha.1、DSH 0.4.1-alpha.1。
- Add Cordis 4.3.1-alpha.1, Schemastery 3.21.1-alpha.1, DSH 0.4.1-alpha.1 to the supported version ranges.

## 0.1.10 (2026-12-26)

- 兼容目标：DSH 0.4.0-rc.1。保留已有版本范围，验证待完成。
- Compatibility target: DSH 0.4.0-rc.1. Existing version ranges remain; validation is pending.

## 0.1.9 (2026-12-26)

- 安装清单增加对 DSH 0.4.0-alpha.2、Cordis 4.2.2-alpha.4、Schemastery 3.20.2-alpha.4 的支持，原有版本范围保持不变。
- The manifest adds support for DSH 0.4.0-alpha.2, Cordis 4.2.2-alpha.4, Schemastery 3.20.2-alpha.4 and retains the previous version ranges.

## 0.1.8 (2026-12-23)

- 插件安装清单新增 Cordis 4.2.2-alpha.3、Schemastery 3.20.2-alpha.3，保留原版本范围。
- The plugin manifest now accepts Cordis 4.2.2-alpha.3, Schemastery 3.20.2-alpha.3. Previous version ranges remain in the manifest.

## 0.1.7 (2026-12-23)

- 同步 Web 的 PTC 和 Cordis 预设中的进度提示，保留文件工具配置和技能目录缓存。
- Keep progress updates in the PTC and Cordis presets alongside the existing file tools and cached skills.
- 插件安装清单新增 DSH 0.4.0-alpha.1、Cordis 4.2.2-alpha.1、Schemastery 3.20.2-alpha.1，保留原版本范围。
- The plugin manifest now accepts DSH 0.4.0-alpha.1, Cordis 4.2.2-alpha.1, Schemastery 3.20.2-alpha.1. Previous version ranges remain in the manifest.

## 0.1.6

- Match the RC.4 standard, PTC and Cordis presets. Keep the cached skill provider and `tool-fs.applyPatch: false`. Use 0.1.5 for RC.3.
- 同步 RC.4 的 standard、PTC 和 Cordis 预设，保留技能缓存和 `tool-fs.applyPatch: false`。RC.3 继续使用 0.1.5。

## 0.1.5

- Keep progress updates in the RC.3 standard preset. Use 0.1.4 for RC.2.
- 保留 RC.3 标准预设的进度更新。RC.2 继续使用 0.1.4。

## 0.1.4

- Preserve the RC.2 standard, PTC and Cordis tools, bundled skills and filters alongside the existing filesystem patch-tool setting.
- Use the official filesystem provider for lookups that specify an execution host. Local watched skill catalogs still share completed scans.

## 0.1.3

- Align standard, ptc and cordis presets with the tested DSH 0.2.2-alpha.3 source Web composition, preserving the explicit filesystem patch-tool setting.
- Keep every other shipped preset configuration and prompt unchanged; validate against the current Core preset definitions.

## 0.1.2

- Replace scoped skill providers in standard, ptc and cordis Web presets, and defer the optional filesystem dependency.
- Preserve readable roots when another root fails; retry incomplete catalogs.
- Verify preset composition and late filesystem startup.

## 0.1.0

- Cache complete watched skill catalogs across sessions.
- Coalesce concurrent discovery and bound file-read concurrency.
