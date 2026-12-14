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

# The iconsets the docs site serves, from the cork-icon bucket. cork-icon 2 doesn't download them on install, and has the
# cork-icon command; 1.x downloads them all on install (see allowScripts in package.json). Drop the check once 2 is installed.
RUN if [ -e node_modules/.bin/cork-icon ]; then npx cork-icon download --from client/icons.js; fi
COPY services/package-tools ./package-tools
COPY docs /docs

# Build the client
RUN npm run client-build-dist

CMD ["bash", "-c", "tail -f /dev/null"]