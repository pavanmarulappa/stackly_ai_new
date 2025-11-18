# stackly_admin/Dockerfile
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

RUN apt-get update && apt-get install -y build-essential default-libmysqlclient-dev netcat gcc && rm -rf /var/lib/apt/lists/*

COPY stackly_admin/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY stackly_admin/ /app

COPY infra/scripts/entrypoint_django.sh /entrypoint_django.sh
RUN chmod +x /entrypoint_django.sh

EXPOSE 8001
CMD ["/entrypoint_django.sh"]

