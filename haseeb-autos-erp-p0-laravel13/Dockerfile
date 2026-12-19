# OPTIONAL local / CI / VPS container — NOT required for Profile 1 Shared PHP Hosting!
FROM php:8.4-cli-alpine

RUN apk add --no-cache \
    git unzip curl icu-dev libzip-dev oniguruma-dev postgresql-dev \
    && docker-php-ext-install pdo pdo_mysql pdo_pgsql intl bcmath zip pcntl opcache

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
EXPOSE 8000
