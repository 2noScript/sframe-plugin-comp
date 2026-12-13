#!/usr/bin/env bash
set -euo pipefail

version=$(jq -er '.version | strings' plugin.json)
id=$(jq -er '.id | strings' plugin.json)
name=$(jq -er '.name | strings' plugin.json)
kind=$(jq -er '.kind | strings' plugin.json)
tag="v$version"
tag_ref="refs/tags/$tag"
number='(0|[1-9][0-9]*)'
identifier="($number|[0-9]*[A-Za-z-][0-9A-Za-z-]*)"
segment='[a-z0-9]([a-z0-9-]*[a-z0-9])?'

[[ "$version" =~ ^$number\.$number\.$number(-$identifier(\.$identifier)*)?$ ]]
[[ "$id" =~ ^$segment(\.$segment)+$ ]]
[[ "$kind" == comp_pack || "$kind" == captions_pack ]]
[[ "$(jq -er '.repository' plugin.json)" == "$GITHUB_SERVER_URL/$GITHUB_REPOSITORY" ]]
jq -e '.manifest_version == 1 and .api_version == 1 and .catalog == "catalog.json" and (has("clips") | not)' plugin.json >/dev/null

if [[ "$GITHUB_REF_TYPE" == tag ]]; then
  [[ "$GITHUB_REF_NAME" == "$tag" ]]
elif [[ "$BEFORE_SHA" != 0000000000000000000000000000000000000000 ]]; then
  git cat-file -e "$BEFORE_SHA^{commit}"
  if git cat-file -e "$BEFORE_SHA:plugin.json" 2>/dev/null; then
    previous=$(git show "$BEFORE_SHA:plugin.json" | jq -er '.version | strings')
    if [[ "$previous" == "$version" ]]; then
      echo "Plugin version unchanged ($version)"
      exit 0
    fi
  fi
fi

entries=$(jq -er 'select(type == "object" and length > 0) | to_entries[] | [.key, .value.directory, (.value.category // "-")] | @tsv' catalog.json)
while IFS=$'\t' read -r template_id directory category; do
  [[ "$template_id" =~ ^[0-9]{3}$ && "$directory" =~ ^temps/[a-z0-9]+(-[a-z0-9]+)*$ ]]
  grep -Fxq "id: \"$template_id\"" "$directory/guidance.md"
  test -s "$directory/thumb.webp"
  if [[ "$kind" == comp_pack ]]; then
    [[ "$category" != captions ]]
    for file in index.html style.css animation.js; do
      test -s "$directory/preview/$file"
    done
  else
    [[ "$category" == captions ]]
  fi
done <<< "$entries"

git ls-tree -r "$GITHUB_SHA" -- plugin.json catalog.json LICENSE temps | awk '$1 !~ /^100(644|755)$/ {exit 1}'
asset="$RUNNER_TEMP/$id-$version.zip"
git archive --format=zip --output="$asset" "$GITHUB_SHA" -- plugin.json catalog.json LICENSE temps
unzip -tq "$asset"

if git show-ref --verify --quiet "$tag_ref"; then
  [[ "$(git rev-parse "$tag_ref^{commit}")" == "$GITHUB_SHA" ]]
else
  git push origin "$GITHUB_SHA:$tag_ref"
fi

publish=(gh release create "$tag" --repo "$GITHUB_REPOSITORY" --verify-tag --title "$name $version")
if [[ "$version" == *-* ]]; then
  publish+=(--prerelease)
fi
"${publish[@]}" "$asset" --notes "SFrame template pack. The ZIP uses the same format on all desktop platforms."
