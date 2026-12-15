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

# The prebuilt bundles the docs site serves at /bundle (see package-tools/lib/bundles.js), from the cork-theme bucket.
# Not wired up yet. For cork-kube's `cork-kube build gcb`, the bucket key comes in as a build secret: the project's cork-kube config
# lists the cork-theme-service-account-key secret, which cork-kube loads into the CORK_THEME_SERVICE_ACCOUNT_KEY env var, and the
# image's .cork-build options pass it on:  "secret": ["id=google_key,env=CORK_THEME_SERVICE_ACCOUNT_KEY"]
# The key is only used within this step, so it isn't left in an image layer (as `gcloud auth activate-service-account` would).
# RUN --mount=type=secret,id=google_key \
#   GOOGLE_APPLICATION_CREDENTIALS=/run/secrets/google_key node package-tools/bin/package-tools.js bundles download --all
COPY docs /docs

# Build the client
# todo: uncomment when versions are updated
# RUN npm run client-build-dist

CMD ["bash", "-c", "tail -f /dev/null"]