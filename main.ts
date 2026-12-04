// Cerita Pendek Terbaik untuk Animasi AI — entry program.
// Writes one short story (1-1000 characters, UTF-8) to /output/entry.txt.
// Honours MAKEFUN_OUTPUT_DIR / OUTPUT_DIR for local trials.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story: string =
  "Jam empat pagi, Bu Lastri, 62 tahun, berkerudung biru pudar, menyusuri gang sempit mengetuk jendela dengan tongkat bambu. " +
  "Tap. Lampu dapur menyala. Tap. Tukang roti menguleni adonan. Tap. Sopir angkot memanaskan mesin. " +
  "Tap. Anak-anak berlari membawa tas sekolah. Tiga puluh tahun ia membangunkan kampung, tapi tak pernah ada yang membangunkannya. " +
  "Pagi itu, untuk pertama kali, ia tidak berbelok ke gang. Ia mendaki bukit di belakang kampung, duduk di rumput basah, " +
  "dan menonton langit berubah jingga di atas atap-atap seng. Di bawah, kampung terlambat: roti gosong, angkot kosong, gerbang sekolah terkunci. " +
  "Ia turun dengan langkah berat, siap dimarahi. Tapi di depan rumahnya tukang roti menunggu memegang termos teh. " +
  "\"Besok giliran kami, Bu,\" katanya. \"Ibu tidur saja. Kami yang mengetuk.\" " +
  "Esoknya jam empat, Bu Lastri terbangun bukan oleh ayam, melainkan ketukan pelan di jendelanya sendiri. " +
  "Tap. Ia tersenyum, lalu menutup mata lagi, membiarkan kampung membangunkannya.";

function gateCheck(text: string): void {
  const codePoints = [...text].length;
  const utf16Units = text.length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`gate: code-point count ${codePoints} outside 1-1000`);
  }
  if (utf16Units < 1 || utf16Units > 1000) {
    throw new Error(`gate: UTF-16 length ${utf16Units} outside 1-1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("gate: leading/trailing whitespace or newline");
  }
}

gateCheck(story);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");

console.log(
  `wrote entry.txt: ${[...story].length} code points, ${story.length} UTF-16 units, ${Buffer.byteLength(story, "utf8")} bytes`
);
