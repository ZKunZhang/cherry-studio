Tested head `e7679901c7d9d0c177820680bff529b7e2117130` for #31270

# Finder tag preservation verification

Baseline `087d76e694cd9a661aa7971b91ce5b412b516009`. Candidate is the PR head associated with this report. The patch changes the conditional buffer-save preparation and adds native MCP regressions, a removed-target regression, and a bilingual bug-fix note.

## Scenario and observed results

The macOS arm64 replay creates `plan.md` with `status=before`, mode `0640`, and a valid binary plist Finder tag named `QA-31270` with color 6 (red). It invokes the built-in Filesystem MCP through a fresh in-process client for read, edit, and read again. The edit replaces `before` with `after`. The recorder also reads the real `com.apple.metadata:_kMDItemUserTags` xattr through the system command.

On the baseline, MCP reports `Edited: plan.md` and a fresh read returns `status=after`, but the tag is absent. On the candidate, the same edit and read succeed and the exact tag bytes remain. Both preserve mode `0640`. The screenshots below render those recorded outputs in an isolated Electron transcript viewer. They were inspected and do not display the Finder or Cherry application interface.

| Before | After |
| --- | --- |
| ![Baseline loses the Finder tag after a successful edit](./before.png) | ![Candidate preserves the exact Finder tag bytes](./after.png) |

## Replay

Environment was macOS arm64, Node 26.15.1, pnpm 12.6.0 and Electron 45.8.2. The metadata operations use the real macOS filesystem and `/usr/bin/xattr`, with no metadata mocks or model provider.

The committed native regression reaches the same MCP boundary for a direct path and an internal symlink. Run it with the following explicit consumer checks.

```sh
pnpm test:main src/main/ai/mcp/servers/filesystem/__tests__/filesystem.native.test.ts src/main/ai/mcp/servers/filesystem/__tests__/filesystem.test.ts src/main/utils/file/__tests__/fs.test.ts src/main/services/file/utils/__tests__/content.test.ts src/main/services/file/__tests__/FileEditService.test.ts src/main/services/file/internal/content/__tests__/write.test.ts
```

185 tests passed across six files. The two new tag cases failed on the baseline with the attribute missing. The candidate verifies the edited text, original tag bytes and mode, a surviving final symlink, and absence of temporary files. A real read-only tag-copy failure rejects the edit while preserving the original content, tag and mode. The removed-target regression verifies `ENOENT` and no recreated target or temporary file. Existing stale-content, no-tag, permission-mode and consumer tests remain green.

Scoped Oxlint, Oxfmt and `git diff --check` passed. `pnpm typecheck:node` passed. `pnpm docs:check` and the note pairing check passed. All affected documentation candidates were inspected. The new note owns the metadata-copy decision and its failure tradeoff.

## Boundaries

This repairs the Finder tag on conditional buffer saves on macOS. Other extended attributes, ACLs and generic unconditional writes are outside this fix. The system command uses argument arrays and `-s` for no symlink traversal. The existing final content/version check still follows metadata preparation. A metadata command failure aborts the save. In particular, tagged read-only files reject editing when their temporary file refuses the xattr write. A tag change made by another application after the copy is outside the existing path-based save boundary. Windows and Linux behavior was covered by shared source checks, with no new platform execution here.

## Recorded MCP output

### Before

```json
{
  "scenario": "Built-in Filesystem MCP read → edit → reconnect/read",
  "tag": "QA-31270 (red)",
  "before": {
    "content": "File: plan.md\n\n     1\tstatus=before\n     2\t",
    "finderTags": "62706c6973743030a1015a51412d33313237300a36080a0000000000000101000000000000000200000000000000000000000000000015",
    "mode": "640"
  },
  "edit": "Edited: plan.md",
  "after": {
    "content": "File: plan.md\n\n     1\tstatus=after\n     2\t",
    "finderTags": null,
    "mode": "640"
  }
}
```

### After

```json
{
  "scenario": "Built-in Filesystem MCP read → edit → reconnect/read",
  "tag": "QA-31270 (red)",
  "before": {
    "content": "File: plan.md\n\n     1\tstatus=before\n     2\t",
    "finderTags": "62706c6973743030a1015a51412d33313237300a36080a0000000000000101000000000000000200000000000000000000000000000015",
    "mode": "640"
  },
  "edit": "Edited: plan.md",
  "after": {
    "content": "File: plan.md\n\n     1\tstatus=after\n     2\t",
    "finderTags": "62706c6973743030a1015a51412d33313237300a36080a0000000000000101000000000000000200000000000000000000000000000015",
    "mode": "640"
  }
}
```
