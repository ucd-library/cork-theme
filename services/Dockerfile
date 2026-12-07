FROM node:26

RUN apt-get update && apt-get install -y \
  apt-transport-https \
  ca-certificates \
  gnupg \
  curl \
  cron \
  lsb-release \
  vim \
  procps

# Set working directory
RUN mkdir /services
WORKDIR /services

# Install node dependencies
COPY services/package.json .
COPY services/package-lock.json .
RUN npm install

# Extensions that depend on cork-theme get the local package, not the published one npm installs for them
RUN mkdir -p node_modules/@ucd-lib && rm -rf node_modules/@ucd-lib/cork-theme && ln -s /services node_modules/@ucd-lib/cork-theme

# Copy source code
COPY services/client ./client
COPY services/package ./package
COPY services/package-tools ./package-tools
COPY docs /docs

# Build the client
RUN npm run client-build-dist

CMD ["bash", "-c", "tail -f /dev/null"]