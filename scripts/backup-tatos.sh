#!/bin/bash
# Backup diario do Postgres da Tatos Tabacaria com rotacao de 7 dias
set -euo pipefail

BACKUP_DIR=/home/ubuntu/backups/tatos-postgres
PROJECT=compose-navigate-virtual-panel-b97iqu
mkdir -p "$BACKUP_DIR"

PG=$(docker ps -q --filter "label=com.docker.compose.project=$PROJECT" --filter "label=com.docker.compose.service=postgres" | head -1)
if [ -z "$PG" ]; then
  echo "$(date -Is) ERRO: container postgres nao encontrado" >&2
  exit 1
fi

STAMP=$(date +%Y%m%d-%H%M%S)
docker exec "$PG" pg_dump -U tatos tatos | gzip > "$BACKUP_DIR/tatos-$STAMP.sql.gz"

find "$BACKUP_DIR" -name 'tatos-*.sql.gz' -mtime +7 -delete
echo "$(date -Is) OK: tatos-$STAMP.sql.gz"
