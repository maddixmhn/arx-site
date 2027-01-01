# ARX family

## What runs where

The OS image builds with Man and Code. AI and Agent run separately. Packaging them and the apps below for the desktop is in work. This is a product path, not a requirement to install Debian.

| Product / repository | Who uses it and what it owns | Dependencies and overlap |
| --- | --- | --- |
| ARX OS / arx-os | PC users boot the Debian live desktop | live-build hooks 0500 and 0510 install a Code release and a pinned Man tree |
| ARX Man / arx-man | Local users select a model that fits their hardware and approve actions | Python assistant, model providers, desktop launcher in OS |
| ARX AI / arx-ai | Developers compare agent sessions, diffs and approvals | T3 Code, installed agents, embedded screens and plugin copies under arx/ |
| ARX Code / arxcode | Developers edit and test a checkout from the terminal | OpenCode fork, model provider, Linux archive consumed by OS |
| ARX Agent / arx-agent | Operators control a shared board by camera | Private runtime shares control components with Screens and AI |
| ARX Screens / arx-ai-screens | Interface developers maintain the earlier board and globe preview | Private predecessor, compare components, engine and lib against Agent before porting |
| ARX Arena / arx-arena | Market researchers compare charts and test strategies | Market data, no confirmed OS runtime dependency |
| ARX VPN archive / arx-vpn-archive | Nobody; kept as a private record | The first private core, replaced by the public client; never made public |
| ARX VPN / arx-vpn | End users obtain the public network client | Public since 30 December 2026; the old private core is archived |
| ARX Hypernova / arx-hypernova | Server operators administer the server side | 3x-ui lineage, GPL-3.0, separate from the Worker |
| ARX Supernova / arx-supernova | Edge operators manage the Cloudflare Worker | Nova Worker lineage, GPL-2.0, independent of Hypernova |
| ARX Studio / arx-studio | Developers explore 25 distinct bilingual website starter frontends with original SVG visuals and local demos | Separate public static gallery, optional local SQLite catalog, no production commerce backend or required desktop dependency |
| ARX Plugins / arx-plugins | Agent authors connect external tools to running screens | Plugin catalogue and server, overlaps AI's bundled plugin |
| ARX site / arx-site | Visitors find products and public downloads | Static Node build, GitHub Releases at runtime, owner of the shared identity |
| ARX Panel / concept | Hosts manage sites and databases | No verified shipping dependency |
| ARX Model / experiment | Offline users ask questions locally | No verified release or required Man dependency |
| ARX Script / proposal | Authors describe tasks and permissions | No verified interpreter |

Evidence on 2026-12-29 came from sibling checkouts, the project map, task list and queue. Arena, the VPN client and both Nova repositories were absent locally. Confirm their remotes, licences and ancestry before changing their status. The two Nova bases above are from the plan. Keep proprietary Nova Server and noncommercial reference code out of imports.

Agent and Screens share an identical components/air-control.tsx blob, also present at arx/components/air-control.tsx in AI. The two plugins/arx-os trees in Plugins and AI differ. Compare server.mjs and skills before picking changes. Make Agent the private screen owner. Only reviewed public exports may enter AI. Keep the public plugin catalogue canonical and test its protocol against both apps. Avoid a fourth copy of the screens.

## Proposed destinations

Keep OS as the public home for the first-party desktop tools. Import Man and Plugins under tools/ without changing the existing live-build root. Bring Screens into private Agent under legacy/screens. Review unique changes there before moving individual components into the runtime. Keep AI, Code, VPN and both Nova projects separate for upstream updates and licence boundaries. Keep MSX separate for public releases, Arena for its independent app and data lifecycle, Studio for its web starter gallery and source, and this site for distribution. Studio links to its [live gallery](https://arx-studio-maddix.vercel.app) and [public code](https://github.com/maddixmhn/arx-studio), without a release-download channel. No new repository is needed.

## Rehearsal for the owner

These commands are a plan only. Use Bash with git-subtree in a new private scratch directory on an approved migration host. Use full clones. Check source ownership, licence, history for sensitive files, submodules, LFS objects and target visibility before each import. Stop on any uncertainty. Mirror bundles cover Git refs, not LFS objects, issues or release attachments. Retain the old hosts and back up those separately. Never publish private refs to a public target.

```bash
set -euo pipefail
base=https://github.com/maddixmhn
root=$PWD
for r in arx-os arx-man arx-plugins arx-agent arx-ai-screens; do
  git clone --mirror "$base/$r.git" "$r.mirror"
  git -C "$r.mirror" fsck --full
  git -C "$r.mirror" bundle create "$root/$r.bundle" --all
  git -C "$r.mirror" bundle verify "$root/$r.bundle"
done
for r in arx-os arx-agent; do
  git clone --no-local "$root/$r.mirror" "$r"
  git -C "$r" switch -c family-import
  git -C "$r" branch before-family HEAD
  test -z "$(git -C "$r" status --porcelain)"
done

join_tree() (
  cd "$root/$1"
  src="$root/$2.mirror"
  prefix=$3
  test ! -e "$prefix"
  test -z "$(git status --porcelain)"
  tip=$(git -C "$src" rev-parse HEAD)
  git fetch --no-tags "$src" \
    "refs/heads/*:refs/heads/import/$2/*" \
    "refs/tags/*:refs/tags/import/$2/*"
  git branch "before-$2" HEAD
  git subtree add --prefix="$prefix" "$tip"
  git merge-base --is-ancestor "$tip" HEAD
  test "$(git rev-parse "HEAD:$prefix")" = "$(git rev-parse "$tip^{tree}")"
  git diff --exit-code "before-$2" HEAD -- . ":(exclude)$prefix"
  test -z "$(git status --porcelain)"
  git fsck --full
)
join_tree arx-os arx-man tools/man
(cd arx-os/tools/man && PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s tests)
join_tree arx-os arx-plugins tools/plugins
(cd arx-os/tools/plugins && node --test plugins.test.mjs)
join_tree arx-agent arx-ai-screens legacy/screens
(cd arx-agent && git diff --stat HEAD:components HEAD:legacy/screens/components)
```

Omit squash. Original commit IDs remain reachable through the second parent. Side branches and tags live under import/source-name and in the bundles. Preserve these refs in the approved target during handover. Review the component diff, run Agent's existing board and camera checks, and exclude legacy/screens from app builds and release packaging. Check that imported workflows cannot run from a new root. Rebuild and boot OS in its existing Linux CI and verify both launchers before switching consumers.

In a separate reviewed change, update the OS Man hook to use tools/man, the Man archive extraction path in install.sh, plugin discovery URLs and site release sources. Keep old download URLs until the replacement channel serves verified files. If tools share one release repository, filter by product before switching. Test the old and new install paths from clean machines.

## Back out or hand over

For a failed rehearsal, switch to the saved branch in the affected clone. Keep the import for inspection. For example, run `git -C arx-os switch before-arx-plugins` or `git -C arx-agent switch before-family`. Verify with `git status --short` and `git rev-parse HEAD` against the saved ref. To recover independently, run `git clone arx-man.bundle recovered-man` and `git -C recovered-man fsck --full`, substituting the source name as needed.

After integration, revert consumer changes first. Find the import merges with `git log --first-parent --merges --oneline`. Run `git revert -m 1 "$merge"` for each selected subtree merge, newest first, with merge set to its reviewed ID. Compare the affected paths with before-family and rerun the same checks. Restore the original README through a revert if a pointer was added.

Only after owner approval and successful cutover, prepend a README link in each original repository to its destination and path from the commands above. Keep the installation history and release links below it. Verify the link using the original audience's access. Leave all repositories and releases intact. The owner decides any later archival.
