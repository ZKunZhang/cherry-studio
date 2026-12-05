# Agent Note: Scope tool approval shortcuts to the card

Status: implemented

English | [中文](2026-12-05-approval-card-keyboard-focus.zh.md)

## Problem

Window-level shortcuts gave inconsistent results when focus moved away from the approval card. Enter could activate the focused control, while Escape could still reject the pending tool call.

## Decision

The approval card handles its own shortcuts and tells users to reach it with Tab. Enter on the card uses its primary action, and Escape inside the card denies when an eligible rejection is available. Each button keeps its native keyboard activation.

## Alternatives considered

- Capture Enter at the window level. A key intended for another control could authorize tool execution.
- Move focus back into the card whenever focus leaves. This would interrupt navigation and editing elsewhere in the conversation.

## Consequences

Decisions made with shortcuts require focus in the card. The pending request stays visible while the user interacts elsewhere. Persistent-only runtime options require explicit button activation.

## Verification

- Regression — `PermissionRequestComposer.test.tsx` reproduces the outside-focus rejection on the previous component and verifies card focus, explicit button activation, cancellation with a reason, and input-method composition.
