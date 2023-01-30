#!/bin/bash

set -e
set -x

echo "NODE_ENV:$NODE_ENV"
echo "BUILD_ENV:$BUILD_ENV"

node -v
yarn config set registry https://artifactory.phonepe.com/repository/npm-all
yarn install
APP_VERSION=$CI_PIPELINE_IID
yarn build:ci
node sync-assets.js

if [[ "$CI_ENVIRONMENT_NAME" == "preprod" ]]; then
    mv nginx-conf/csp_preprod.conf nginx-conf/csp.conf
    mv nginx-conf/nginx_preprod.conf nginx-conf/nginx.conf
fi

sed -i "s,METRICS_INGESTION_HOST,${METRICS_INGESTION_HOST},g" ./telegraf/telegraf.conf
sed -i "s,METRICS_INGESTION_PREFIX,${METRICS_INGESTION_PREFIX},g" ./telegraf/telegraf.conf
sed -i "s,METRICS_INGESTION_NAMESPACE,${METRICS_INGESTION_NAMESPACE},g" ./telegraf/telegraf.conf

docker build -t docker.phonepe.com:5000/pp-pulse-website:$APP_VERSION-$BUILD_ENV . &&
docker push docker.phonepe.com:5000/pp-pulse-website:$APP_VERSION-$BUILD_ENV