#!/bin/bash

set -e

echo "NODE_ENV:$NODE_ENV"
echo "BUILD_ENV:$BUILD_ENV"
export no_proxy=".phonepe.nm5,.phonepe.mh1,.phonepe.nmg,.phonepe.mhg,.phonepe.com,.phonepe.mhr"

ROSEY_KEY=`awk '/web-ci/{print $2}' /rosey/config.yml`
OLYMPUS_CLIENT_KEY=`curl --header "Authorization: Bearer ${ROSEY_KEY}" "https://rosey.phonepe.com/configs/web-ci/pulseWebsite/nm5/raw" | awk '/olympusClientKey/{print $2}'`

if [[ "$CI_ENVIRONMENT_NAME" == "production" ]]; then
   OLYMPUS_CLIENT_SECRET_KEY=$OLYMPUS_CLIENT_KEY
else
    OLYMPUS_CLIENT_SECRET_KEY=$OLYMPUS_CLIENT_SECRET
fi
set -x
n 18
node -v
# yarn config set registry https://artifactory.phonepe.com/repository/npm-all
yarn --ignore-engines
APP_VERSION=$CI_PIPELINE_IID
yarn build:ci
set +x
OLYMPUS_CLIENT_SECRET_KEY=$OLYMPUS_CLIENT_SECRET_KEY yarn sync
set -x

if [[ "$CI_ENVIRONMENT_NAME" == "preprod" ]]; then
    mv nginx-conf/csp_preprod.conf nginx-conf/csp.conf
    mv nginx-conf/nginx_preprod.conf nginx-conf/nginx.conf
fi

sed -i "s,METRICS_INGESTION_HOST,${METRICS_INGESTION_HOST},g" ./telegraf/telegraf.conf
sed -i "s,METRICS_INGESTION_PREFIX,${METRICS_INGESTION_PREFIX},g" ./telegraf/telegraf.conf
sed -i "s,METRICS_INGESTION_NAMESPACE,${METRICS_INGESTION_NAMESPACE},g" ./telegraf/telegraf.conf

docker build -t docker.phonepe.com:5000/pp-pulse-website:$APP_VERSION-$BUILD_ENV . &&
docker push docker.phonepe.com:5000/pp-pulse-website:$APP_VERSION-$BUILD_ENV
