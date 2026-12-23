Environment: Linux sandbox, no network, no Android SDK, no Gradle wrapper (created by `cap add android` in CI)
| Test | Result |
|---|---|
| npm ci | FAIL (ไม่มี lockfile, สร้างไม่ได้เพราะไม่มี network) |
| npm run validate | PASS 1240/0 |
| npm run export | PASS (/tmp/sheet.raw 7,864,320 bytes = 1536x1280 RGBA) |
| tsc / vite build | NOT VERIFIED |
| Save/load, UI | NOT VERIFIED |
| Cap sync / Gradle / APK | NOT VERIFIED, ไม่มี APK |
