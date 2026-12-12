# Unduh artifact GitHub dengan beberapa sambungan sekaligus (mirip IDM).
# Pakai: bash out/penglaris/unduh_cepat.sh <id_artifact> <berkas_keluaran.zip> [jumlah_sambungan]
set -e
ID=$1; OUT=$2; N=${3:-8}
GH="/c/Program Files/GitHub CLI/gh.exe"; R=awanspot-ship-it/wengi-story
# link unduhan sementara (berlaku singkat); token tidak ditampilkan
link() { curl -s -o /dev/null -w '%{redirect_url}' -H "Authorization: Bearer $("$GH" auth token)" "https://api.github.com/repos/$R/actions/artifacts/$ID/zip"; }
UKURAN=$(curl -s -r 0-0 -D - -o /dev/null "$(link)" | tr -d '\r' | awk -F/ 'tolower($0) ~ /^content-range/ {print $2}')
[ -n "$UKURAN" ] || { echo "gagal membaca ukuran"; exit 1; }
BAGIAN=$(( (UKURAN + N - 1) / N )); URL=$(link)
for i in $(seq 0 $((N - 1))); do
  A=$((i * BAGIAN)); B=$((A + BAGIAN - 1)); [ $B -ge $UKURAN ] && B=$((UKURAN - 1))
  curl -s --fail --retry 5 -r $A-$B -o "$OUT.bagian$i" "$URL" &
done
wait
: > "$OUT"; for i in $(seq 0 $((N - 1))); do cat "$OUT.bagian$i" >> "$OUT"; done
rm -f "$OUT".bagian*
HASIL=$(stat -c %s "$OUT"); echo "ukuran $HASIL dari $UKURAN"; [ "$HASIL" = "$UKURAN" ]
