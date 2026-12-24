// Télécharge des photos libres (Wikimedia Commons) dans img/ au build Vercel. Ne fait jamais échouer le build.
// Avec PEXELS_API_KEY (gratuite) : Pexels, usage commercial libre. Crédits : img/CREDITS.txt
import { writeFile, mkdir, appendFile } from "node:fs/promises";
const KEY = process.env.PEXELS_API_KEY, H = { "User-Agent": "Bigotte-demo/1.0 (maquette AR STUDIO)" };
const Q = { "spec-1":["car diagnostic scanner","scan"], "spec-2":["clutch","clutch"], "spec-3":["diesel particulate filter","particulate"], "atelier-1":["car engine bay","engine"], "atelier-2":["car repair garage","garage"], "atelier-3":["mechanic tools","tool"] };
const OK = /^(cc0|public domain|pd|cc[- ]by(-sa)?[- ]?[\d.]*)/i;
await mkdir("img", { recursive: true }); await writeFile("img/CREDITS.txt", "");
const save = async (n, url, note) => { await writeFile(`img/${n}.jpg`, Buffer.from(await (await fetch(url, { headers: H })).arrayBuffer())); await appendFile("img/CREDITS.txt", `${n}.jpg : ${note}\n`); console.log(n, "OK"); };
for (const [n, [q, key]] of Object.entries(Q)) {
  try {
    if (KEY) { const p = (await (await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=1&orientation=landscape`, { headers: { Authorization: KEY } })).json()).photos?.[0]; if (p) { await save(n, p.src.large, `Pexels, ${p.photographer}, ${p.url}`); continue; } }
    const u = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=30&gsrsearch=${encodeURIComponent(q + " filetype:bitmap")}&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1200`;
    const pages = Object.values((await (await fetch(u, { headers: H })).json()).query?.pages ?? {});
    const hit = pages.filter(p => p.title.toLowerCase().includes(key)).map(p => p.imageinfo?.[0]).find(i => i && i.width >= 1000 && OK.test(i.extmetadata?.LicenseShortName?.value ?? ""));
    if (!hit) { console.log(n, "aucune photo libre trouvée"); continue; }
    const m = hit.extmetadata;
    await save(n, hit.thumburl, `Wikimedia Commons, ${m.Artist?.value?.replace(/<[^>]+>/g, "") ?? "auteur inconnu"}, ${m.LicenseShortName.value}, ${hit.descriptionurl}`);
  } catch (e) { console.log(n, "erreur", e.message); }
}
