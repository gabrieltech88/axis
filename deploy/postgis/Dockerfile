FROM postgres:17.12-trixie@sha256:2c8b5bd9fc09bfde001dd6a6f7cd19294a20be098d555b64c945a1de8a233a49

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        postgresql-17-postgis-3=3.7.0+dfsg-3.pgdg13+1 \
        postgresql-17-postgis-3-scripts=3.7.0+dfsg-3.pgdg13+1 \
    && rm -rf /var/lib/apt/lists/*
