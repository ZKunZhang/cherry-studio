# Agent Note: 将工具审批快捷键限定在卡片内

Status: implemented

[English](2026-12-05-approval-card-keyboard-focus.md) | 中文

## Problem

焦点移出审批卡后，窗口级快捷键的行为不一致。Enter 可能触发当前聚焦的控件，而 Escape 仍可能拒绝待审批的工具调用。

## Decision

审批卡自行处理快捷键，并提示用户按 Tab 将焦点移到卡片。在卡片上按 Enter 会执行主要操作。在卡片内按 Escape 时，如果有可用的拒绝选项，就会拒绝请求。各按钮保留原生的键盘触发行为。

## Alternatives considered

- 在窗口级捕获 Enter。原本用于操作其他控件的按键可能授权工具执行。
- 每次焦点离开时都将其移回卡片。这会打断用户在会话其他区域的导航和编辑。

## Consequences

使用快捷键审批时，焦点须在卡片内。用户在其他区域操作期间，待审批请求仍可见。如果运行时仅提供持久授权选项，用户需要明确触发对应的按钮。

## Verification

- Regression — `PermissionRequestComposer.test.tsx` 在旧组件中重现焦点位于卡片外时触发拒绝的行为，并验证卡片聚焦、明确触发按钮、带理由拒绝和输入法组字。
