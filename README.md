# Boost-X Daily — boost-x-daily-20261221-2000

![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)
![rank top 50](https://img.shields.io/badge/rank-top%2050-0ea5e9)
![reward $100 USDC](https://img.shields.io/badge/reward-%24100%20USDC-16a34a)

Entry by **Dansam97** untuk bounty harian Boost-X di [make.fun](https://make.fun).
Pool **$100 USDC** dibagi ke **50 peringkat teratas**, gratis masuk,
tutup **23 Des 2026 03:00 WIB** (22 Des 2026 20:00 UTC).

## Cara kerja bounty

1. Ambil maksimal 4 post dari pool: floor post
   https://x.com/makefunai/status/2134386836470653401 atau post
   @makefunai sesudahnya.
2. Quote atau reply tiap post pilihanmu dengan wording yang unik —
   jangan duplikat antarpost.
3. Like setiap post yang kamu jawab.
4. Skor: repost + quote bernilai 2, like bernilai 1. Makin ramai
   interaksinya, makin tinggi peluang masuk top 50.

Repo ini adalah wadah entry-nya: `POSTS.json` menampung URL post X
hasil quote/reply tersebut, lalu `main.ts` memvalidasi dan
menerbitkannya ke direktori output untuk grader.

## File

| File | Isi |
|---|---|
| `main.ts` | Validator + publisher `POSTS.json` (Node 22, stdlib saja, tanpa network) |
| `POSTS.json` | Daftar 1–4 URL post X peserta |
| `README.md` | Dokumen ini |
| `LICENSE` | MIT |
| `.makefun/freshness.json` | Beacon kesegaran kit make.fun |

## Jalankan lokal

```bash
# isi POSTS.json dengan 1-4 URL post X kamu, lalu:
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

Input tidak valid (bukan JSON, `posts` kosong, lebih dari 4, atau
bukan string URL) membuat program keluar non-zero dengan pesan
kesalahan di stderr. Output disalin byte-for-byte dari input.

## Join make.fun

Mau ikut bounty berikutnya? Daftar pakai referral code
**p62m1pd8**: https://make.fun/?ref=p62m1pd8
