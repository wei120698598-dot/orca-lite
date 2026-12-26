#!/usr/bin/env bash
set -euo pipefail

# Sync upstream/main into local main (ff-only) and optionally push origin/main.
# Then merge main into feature/orca-lite so Lite stays cleanly separated from upstream.

UPSTREAM_REMOTE="${UPSTREAM_REMOTE:-upstream}"
ORIGIN_REMOTE="${ORIGIN_REMOTE:-origin}"
MIRROR_BRANCH="${MIRROR_BRANCH:-main}"
LITE_BRANCH="${LITE_BRANCH:-feature/orca-lite}"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Working tree is not clean. Commit or stash changes before syncing." >&2
  exit 1
fi

echo "Fetching ${UPSTREAM_REMOTE}/${MIRROR_BRANCH}..."
git fetch "${UPSTREAM_REMOTE}" "${MIRROR_BRANCH}"

echo "Fast-forwarding ${MIRROR_BRANCH} to ${UPSTREAM_REMOTE}/${MIRROR_BRANCH}..."
git checkout "${MIRROR_BRANCH}"
git merge --ff-only "${UPSTREAM_REMOTE}/${MIRROR_BRANCH}"

if [[ "${PUSH_MAIN:-0}" == "1" ]]; then
  echo "Pushing ${MIRROR_BRANCH} to ${ORIGIN_REMOTE}..."
  git push "${ORIGIN_REMOTE}" "${MIRROR_BRANCH}"
fi

echo "Merging ${MIRROR_BRANCH} into ${LITE_BRANCH}..."
git checkout "${LITE_BRANCH}"
git merge --no-edit "${MIRROR_BRANCH}"

echo "Done. Review changes, verify build, and push ${LITE_BRANCH} when ready."
