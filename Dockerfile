FROM public.ecr.aws/docker/library/nginx:alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY out /site
RUN chmod -R a+rX /site /etc/nginx/conf.d && nginx -t
