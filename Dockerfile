FROM docker.phonepe.com:5000/pp-focal-nodejs-16

COPY proxy.conf /etc/apt/apt.conf.d/proxy.conf

RUN apt-get update && apt-get install curl build-essential nginx nginx-extras -y
# RUN apt-get install telegraf -y
# RUN curl -x http://tinyproxy.phonepe.nm5:8888 https://dl.influxdata.com/telegraf/releases/telegraf_1.22.4-1_amd64.deb -o /tmp/telegraf_1.22.4-1_amd64.deb
# RUN dpkg -i /tmp/telegraf_1.22.4-1_amd64.deb
ARG HTTP_PROXY="http://tinyproxy.phonepe.nm5:8888"

RUN npm config set https-proxy http://tinyproxy.phonepe.nm5:8888
RUN npm config set http-proxy http://tinyproxy.phonepe.nm5:8888

COPY public/ /var/www/phonepe/

RUN chmod -R 0755 /var/www/phonepe/

COPY nginx-conf/nginx.conf /etc/nginx/sites-available/phonepe.conf
COPY nginx-conf/csp.conf /etc/nginx/conf.d/csp.conf
COPY nginx-conf/compression.conf /etc/nginx/conf.d/compression.conf
COPY nginx-conf/redirects.conf /etc/nginx/phonepe/redirects.conf
COPY telegraf/aggregator.star /etc/telegraf/aggregator.star
COPY telegraf/telegraf.conf /etc/telegraf/telegraf.conf

RUN touch /var/log/nginx/access.log /var/log/nginx/error.log

RUN rm /etc/nginx/sites-available/default && rm /etc/nginx/sites-enabled/default \
    && ln -s /etc/nginx/sites-available/phonepe.conf /etc/nginx/sites-enabled/phonepe.conf

CMD nginx -g "daemon off;"
