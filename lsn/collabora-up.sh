# this adds collabora support to the already running lsn docker stack

docker-compose -f compose-collabora.yml up -d
docker compose -f compose-collabora.yml logs collabora