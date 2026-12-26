---
id: "149"
title: Papercraft Sports
category: papercraft
genre: "sports stories and action"
technique: [three, papercraft]
difficulty: 4
duration_s: 8
narration: true
name_vi: "Thể thao papercraft"
description: "Dựng sân và vận động viên bằng giấy 3D, với điểm chạm, phản ứng và chuyển cảnh theo chuyển động."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 149 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Tell a sporting moment through visible preparation, contact and reaction in a layered paper stadium.

## 2. Suitable content

Use for athlete stories, drills, match explainers and sporting milestones. Apply the [Story workflow](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-story/SKILL.md) when building a film with several shots.

## 3. Content inputs

Require the sport, venue, athletes and decisive action. Record contact points, planted feet, prop grips and travel direction. When showing a real match, use sourced scores and dates. Include speech or commentary only when the brief needs it.

## 4. Visual direction

Use terracotta for dirt, muted turf green for a pitch and cool printed details in the stands. Put warm side light on the paper edges. Keep team colors readable at the actual preview size.

## 5. Layout

Establish the venue in a wide shot with foreground barriers, an action plane and distant stands. Use a side or three-quarter angle for a kick, pass, catch or trophy lift so both the relevant limb and the prop are visible. Reserve space for captions or scores.

## 6. Timing

Establish player and target before the attempt. Stage anticipation, contact and follow-through, then show a reaction. Begin the ball path at the contact pose. Carry direction and momentum when the next shot continues the play.

## 7. Motion

Build a separate torso, legs, knees, boots, arms and wrists. Keep the supporting foot anchored during weight transfer and the trophy attached to the grip during a lift. Time flags, paper dust, lights and confetti to the actual action.

## 8. Implementation

Use [Popup 3D](../popup-3d/guidance.md) for the Three.js stage and [Structures](../structures/guidance.md) for scenery or rigid props. Build player poses and ball trajectories from the Comp clock, with separate transforms for the limbs and prop. Use the [shared Papercraft techniques](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/papercraft.md) for paper silhouettes, joint placement and shot seams.

## 9. Sound

Place shoe, ball and crowd cues at the visible action. Keep dialogue and commentary clear over the crowd and carry ambient sound across cuts when the venue remains the same.

## 10. Longer pieces

Vary camera and action across a run, kick, loss, trophy grip or team celebration. Reuse character silhouettes across the film and change staging for each story beat. Keep the scoreboard legible and update it at the relevant event or cut.

## 11. Avoid

Check for repeated blocking hidden by only changing team colors or captions. Preserve ball contact and avoid poses in which the supporting foot slides without a visible reason.

## 12. Review

Capture setup, contact and follow-through, then play neighboring shots together. Check the grip on two frames during a lift. Inspect the score and caption at the scoring event and at the cut. Check player direction, paper thickness, shadows and readability at preview scale.

## AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Layered 3D papercraft sports stadium with articulated paper-jointed athletes, tiered grandstands, fluttering pennants, and warm side lighting.
- **Material & Joint Treatment**: Terracotta dirt (`#C86D51`), muted turf green (`#4F8C5A`), and cool printed stand details; separate articulated limbs (torso, hips, knees, boots, arms) with paper thickness and soft shadows.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Pitch & Dirt | `#4F8C5A`, `#C86D51`, `#F4EFE2` | Muted turf green, terracotta dirt, chalk lines |
| Stands & Flags | `#3B4D6B`, `#D9D2C5`, `#E85D4A` | Tiered stands, paper pennants, goal net |
| Athletes & HUD | `#FFF7EA`, `#2B4C7E`, `#18203A` | Player kits, scoreboard overlay, ink shadows |

### Layer & Composition Rules
- **Layer Stack**: (1) Paper pitch + terracotta track + goal net, (2) 5-tier stadium stands + paper flags, (3) Articulated 3D paper athlete + ball, (4) DOM scoreboard & action caption at frame edge.
- **9:16 & 16:9 Framing**: Three-quarter side angle so the athlete's planted foot, kicking leg, ball trajectory, and goal net are simultaneously legible.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Limb rotations, ball arc, goal net ripple, and scoreboard flip derive deterministically from `timeTicks / ticksPerSecond`.
- **Action Beats**: Anticipation wind-up → planted-foot contact (`2.5s`) → ball flight arc → goal net ripple & scoreboard update (`4.35s`).

### Customizable Slots & Invariants
- **Replaceable Slots**: Sport/venue, athlete team colors, decisive action beat, scoreboard values, commentary captions.
- **Invariants**: Articulated paper limbs with anchored supporting foot during weight transfer, ball trajectory starting at exact contact pose, layered paper stadium depth.

## Xem trước mẫu Comp 16:9

Mẫu **149 · Một cú sút giấy** dài 6 giây. Sân bóng gồm mặt sân, năm bậc khán đài, hàng cờ và lưới có độ dày. Cầu thủ xoay chân sút quanh hông và gối, giữ chân trụ ở vị trí cố định. Ở giây 2,5, bóng bắt đầu đi từ vị trí chạm và bay về góc xa. Tại giây 4,35, lưới nhún và bảng điểm chuyển sang 1 : 0.

[Trang Comp](preview/index.html) khai báo khung 16:9. [CSS](preview/style.css) đặt bảng điểm và nhãn ở mép khung. [Module JavaScript](preview/animation.js) dùng Three.js để dựng sân và khớp nhân vật, PaperKit để dựng cờ giấy. Cả hai thư viện được ghim trên CDN. Khung ảnh đại diện lấy tại 3,9 giây để thấy đường bóng và cả hai lớp sân.
