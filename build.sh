NODE_ENV=production
npm install
APP_VERSION=$(awk -F'\"' '/\"version\": \".+\"/{ print $4; exit; }' package.json)
npm run build:stage &&
node sync-assets.js &&
docker build -t docker.phonepe.com:5000/phonepe-website:${APP_VERSION}-SNAPSHOT . &&
docker push docker.phonepe.com:5000/phonepe-website:${APP_VERSION}-SNAPSHOT