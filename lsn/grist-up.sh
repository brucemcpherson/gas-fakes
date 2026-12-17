# this adds grist support to the already running lsn docker stack

docker-compose -f compose-grist.yml up -d

# you can create an api key with - http://localhost:8484  - if you need a boot key its in the log
docker compose -f compose-grist.yml logs grist