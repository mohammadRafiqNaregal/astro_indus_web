FROM docker.phonepe.com:5000/cs-base-ubuntu18:1.0.0

COPY proxy.conf /etc/apt/apt.conf.d/proxy.conf

RUN apt-get update && apt-get install nginx -y

COPY public/ /var/www/phonepe/

RUN chmod -R 0755 /var/www/phonepe/

COPY nginx-conf/nginx.conf /etc/nginx/sites-available/phonepe.conf
COPY nginx-conf/csp.conf /etc/nginx/conf.d/csp.conf
COPY nginx-conf/compression.conf /etc/nginx/conf.d/compression.conf
COPY nginx-conf/legacy-redirects.conf /etc/nginx/phonepe/legacy-redirects.conf

RUN ln -sf /dev/stdout /var/log/nginx/access.log \
    && ln -sf /dev/stderr /var/log/nginx/error.log

RUN rm /etc/nginx/sites-available/default && rm /etc/nginx/sites-enabled/default \
    && ln -s /etc/nginx/sites-available/phonepe.conf /etc/nginx/sites-enabled/phonepe.conf 

CMD ["nginx", "-g", "daemon off;"]