# comment
FROM python:3.12-slim AS base
ARG VERSION=1.0
ENV PATH="/opt/bin:${PATH}"
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && \
    rm -rf /tmp/*
EXPOSE 8000
CMD ["python", "-m", "http.server", "8000"]
