# SFrame Comp Templates

Source for the `sframe.comp` plugin. The public repository is `2noScript/sframe-plugin-comp`. The manifest uses the `comp_pack` contract. A template bundles one guide, a 640 × 360 WebP thumbnail and a validated Comp preview of up to six seconds.

| ID | Template |
| --- | --- |
| `253` | [Watercolor Storybook Village](temps/watercolor-storybook-village/guidance.md) |

Validate a preview with `sframe validate-comp <directory>/preview --json` after updating its fingerprint with `sframe fingerprint <directory>/preview`.

The release workflow packages this repo when its manifest version changes or the matching tag is pushed. The first release tag is `v1.0.0` and the asset is `sframe.comp-1.0.0.zip`.
