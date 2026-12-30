#!/bin/sh
# Local validation gate: the same checks as the Pages workflow's validate job.
# Expects dependencies to be installed already (npm ci).
set -eu
cd "$(dirname "$0")/.."
npm run validate
npm test
