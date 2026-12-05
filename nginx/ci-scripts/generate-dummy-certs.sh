#!/bin/sh
# Generate dummy certificates for nginx config validation.
# Creates self-signed certs at paths referenced in snippets/tls.conf.

set -eu

CONF="/etc/nginx/snippets/tls.conf"
mkdir -p /ssl

# Extract all unique file paths under /ssl from the config
PATHS=$(awk '{for(i=1;i<=NF;i++) if($i ~ /^\/ssl\//) {gsub(/;$/,"",$i); print $i}}' "$CONF" | sort -u)

# Generate a single self-signed ECDSA P-384 cert and key
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:secp384r1 \
    -keyout /ssl/_dummy.key -out /ssl/_dummy.crt \
    -days 1 -nodes -subj "/CN=test"

# Create copies for each referenced path
for P in $PATHS; do
    case "$P" in
        *.key) cp /ssl/_dummy.key "$P" ;;
        *)     cp /ssl/_dummy.crt "$P" ;;
    esac
done
