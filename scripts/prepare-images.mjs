// Подготовка картинок для сайтов.
//
// Источник истины: assets/images/projects/*.png в этом репозитории.
// Скрипт делает рядом *.webp - современный формат, который отдают оба сайта.
// Оригинальный PNG остаётся нетронутым, поэтому откатиться можно в любой момент.
//
// Запуск:  node scripts/prepare-images.mjs
// Требует cwebp из пакета webp (brew install webp).
import {execFileSync} from "node:child_process";
import {readdirSync, statSync} from "node:fs";
import {join} from "node:path";
import {fileURLToPath} from "node:url";

const DIR = fileURLToPath(new URL("../assets/images/projects/", import.meta.url));
const QUALITY = process.env.WEBP_QUALITY || "90";

function hasWebp() {
    try {
        execFileSync("cwebp", ["-version"], {stdio: "ignore"});
        return true;
    } catch {
        return false;
    }
}

if (!hasWebp()) {
    console.error("cwebp не найден. Установите: brew install webp");
    process.exit(1);
}

let converted = 0;
let savedBytes = 0;

for (const name of readdirSync(DIR)) {
    if (!name.endsWith(".png")) continue;

    const source = join(DIR, name);
    const target = source.replace(/\.png$/, ".webp");
    const before = statSync(source).size;

    execFileSync("cwebp", ["-quiet", "-q", QUALITY, "-m", "6", source, "-o", target]);

    const after = statSync(target).size;
    savedBytes += before - after;
    converted += 1;

    console.log(`${name}: ${(before / 1024).toFixed(0)}K -> ${(after / 1024).toFixed(0)}K`);
}

console.log(`\nГотово: ${converted} файлов, экономия ${(savedBytes / 1024 / 1024).toFixed(2)} МБ`);
