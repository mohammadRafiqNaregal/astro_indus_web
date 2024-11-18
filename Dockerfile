FROM docker.phonepe.com/core/ubuntu/focal/nodejs/18

COPY --chmod=0755 proxy.conf /etc/apt/apt.conf.d/proxy.conf
ENV no_proxy=".phonepe.nm5,.phonepe.mh1,.phonepe.nmg,.phonepe.mhg,.phonepe.com"

RUN apt-get update && apt-get install curl build-essential nginx nginx-extras -y

COPY public/ /var/www/phonepe/

RUN chmod -R 0755 /var/www/phonepe/

COPY --chmod=0755 nginx-conf/nginx.conf /etc/nginx/sites-available/phonepe.conf
COPY --chmod=0755 nginx-conf/csp.conf /etc/nginx/conf.d/csp.conf
COPY --chmod=0755 nginx-conf/compression.conf /etc/nginx/conf.d/compression.conf
COPY --chmod=0755 nginx-conf/redirects.conf /etc/nginx/phonepe/redirects.conf
COPY --chmod=0755 telegraf/aggregator.star /etc/telegraf/aggregator.star
COPY --chmod=0755 telegraf/telegraf.conf /etc/telegraf/telegraf.conf

RUN touch /var/log/nginx/access.log /var/log/nginx/error.log

RUN rm /etc/nginx/sites-available/default && rm /etc/nginx/sites-enabled/default \
    && ln -s /etc/nginx/sites-available/phonepe.conf /etc/nginx/sites-enabled/phonepe.conf

CMD telegraf & \ 
    nginx -g "daemon off;"
