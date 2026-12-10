#!/bin/sh
# Prints nginx `set_real_ip_from` lines from Cloudflare's published ranges.
# Usage: sh scripts/update-cloudflare-ips.sh > nginx/cloudflare-ips.conf
set -eu
for f in ips-v4 ips-v6; do
  curl -fsS "https://www.cloudflare.com/$f" | while read -r ip; do [ -n "$ip" ] && echo "set_real_ip_from $ip;"; done
done
