#!/usr/bin/env bash
set -euo pipefail

# Sync a specific upstream release tag (default: latest stable vX.Y.Z) into lite/main.
# Usage:
#   ./scripts/sync-upstream-lite.sh           # merge latest stable vX.Y.Z tag from upstream
#   ./scripts/sync-upstream-lite.sh v1.4.323  # merge a specific tag from upstream

UPSTREAM_REMOTE="${UPSTREAM_REMOTE:-upstream}"
LITE_BRANCH="${LITE_BRANCH:-lite/main}"
TARGET_TAG="${1:-}"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Working tree is not clean. Commit or stash changes before syncing." >&2
  exit 1
fi

if [[ -z "${TARGET_TAG}" ]]; then
  echo "Finding latest stable vX.Y.Z tag on ${UPSTREAM_REMOTE}..."
  TARGET_TAG="$(git ls-remote --tags --refs "${UPSTREAM_REMOTE}" 'v*' \
    | awk '{print $2}' \
    | sed 's#refs/tags/##' \
    | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' \
    | sort -V \
    | tail -n 1)"
fi

if [[ -z "${TARGET_TAG}" ]]; then
  echo "Could not resolve an upstream release tag." >&2
  exit 1
fi

echo "Fetching tag ${TARGET_TAG} from ${UPSTREAM_REMOTE}..."
git fetch "${UPSTREAM_REMOTE}" "refs/tags/${TARGET_TAG}:refs/tags/${TARGET_TAG}"

echo "Merging ${TARGET_TAG} into ${LITE_BRANCH}..."
git checkout "${LITE_BRANCH}"
git merge --no-edit "${TARGET_TAG}"

echo "Done. Merged ${TARGET_TAG} into ${LITE_BRANCH}."
echo "Review changes, update package.json version if needed, verify build, and tag lite-${TARGET_TAG}-1 when ready."
