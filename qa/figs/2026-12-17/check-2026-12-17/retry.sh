for k in u51 u68 u72 u74; do
  u=$(grep "^$k=" urls.txt|cut -d= -f2-)
  for i in 1 2 3 4 5 6; do
    curl -sL -m 60 --http1.1 -A "Mozilla/5.0" -o pages/$k.bin -w "$k try$i %{http_code} %{size_download}\n" "$u" && [ -s pages/$k.bin ] && break
    sleep 5
  done
done
