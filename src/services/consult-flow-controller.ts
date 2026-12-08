// myMedKitt — Consult Flow Controller
// Thin wrapper around TreeEngine that maintains a cardStack[] for rendering
// all answered + current cards simultaneously. TreeEngine is UNCHANGED.

import { TreeEngine } from './tree-engine.js';
import type { DecisionNode, TreeSession } from '../models/types.js';
import { ForwardMemory, forwardStateFor } from './forward-steps.js';
import type { ForwardStep, ForwardState } from './forward-steps.js';
import { naturalPreviousId, sectionFirstId } from './natural-nav.js';

export interface CardEntry {
  nodeId: string;
  node: DecisionNode;
  selectedOptionIndex?: number;
  selectedLabel?: string;
  /** Whether this card was auto-advanced by smart skip */
  autoAdvanced?: boolean;
}

export class ConsultFlowController {
  private engine: TreeEngine;
  private cardStack: CardEntry[] = [];
  /** Answers given before stepping back, so Next can re-apply them (see forward-steps.ts). */
  private forward = new ForwardMemory();

  constructor(nodes: DecisionNode[], consultTitle = '') {
    this.engine = new TreeEngine(nodes);
    // Display snapshot saved beside the session so Home can list open consults without loading a tree.
    // Strings are copied verbatim from the tree data.
    this.engine.setDisplayProvider((session) => {
      let lastQuestion: string | null = null;
      let lastAnswer: string | null = null;
      for (let i = session.history.length - 1; i >= 0; i--) {
        const id = session.history[i];
        const answer = session.answers[id];
        const node = this.engine.getNode(id);
        if (answer !== undefined && node) {
          lastQuestion = node.title;
          lastAnswer = Array.isArray(answer) ? answer.join(', ') : String(answer);
          break;
        }
      }
      return {
        title: consultTitle || session.treeId,
        waitingOn: this.engine.getNode(session.currentNodeId)?.title ?? '',
        lastQuestion,
        lastAnswer,
      };
    });
  }

  /** Start a new consult from the given entry node */
  startConsult(treeId: string, entryNodeId: string): void {
    this.engine.startTree(treeId, entryNodeId);
    this.cardStack = [];
    this.forward.clear();
    // Don't add current node to stack — it's rendered separately as the active card
  }

  /** Restore session: rebuild card stack from engine history + answers */
  restoreSession(treeId: string): boolean {
    this.forward.clear();
    const restored = this.engine.restoreSession(treeId);
    if (!restored) return false;

    this.cardStack = [];
    const session = this.engine.getSession();
    if (!session) return false;

    // Reconstruct stack from history
    for (const nodeId of session.history) {
      const node = this.engine.getNode(nodeId);
      if (!node) continue;

      const answerLabel = session.answers[nodeId];
      let selectedIndex: number | undefined;
      let selectedLabel: string | undefined;

      if (answerLabel !== undefined) {
        if (Array.isArray(answerLabel)) {
          // Input node with checkbox-group selections
          selectedLabel = answerLabel.join(', ');
        } else {
          selectedLabel = String(answerLabel);
          if (node.options) {
            // Find matching option index for question nodes
            const idx = node.options.findIndex(o => o.label === selectedLabel);
            if (idx !== -1) selectedIndex = idx;
          }
        }
      }

      this.cardStack.push({
        nodeId,
        node,
        selectedOptionIndex: selectedIndex,
        selectedLabel,
      });
    }

    return true;
  }

  /** Deep copy of the live engine session (for Reset -> Undo), or null if none. */
  snapshotSession(): TreeSession | null {
    const session = this.engine.getSession();
    return session ? (JSON.parse(JSON.stringify(session)) as TreeSession) : null;
  }

  /** Put a snapshot back into the persisted session and rebuild the card stack from it. */
  restoreSnapshot(treeId: string, snapshot: TreeSession): boolean {
    this.engine.adoptSession(snapshot);
    return this.restoreSession(treeId);
  }

  /** Select an option on the current (active) card */
  selectOption(optionIndex: number): DecisionNode | null {
    const currentNode = this.engine.getCurrentNode();
    if (!currentNode) return null;

    const selectedLabel = currentNode.options?.[optionIndex]?.label;
    const lenBefore = this.cardStack.length;
    const taken: ForwardStep = { nodeId: currentNode.id, kind: 'option', optionIndex, label: selectedLabel ?? '' };

    // Push current card to answered stack
    this.cardStack.push({
      nodeId: currentNode.id,
      node: currentNode,
      selectedOptionIndex: optionIndex,
      selectedLabel,
    });

    // Navigate engine
    this.engine.selectOption(optionIndex);
    this.autoSkipIfNeeded();
    this.recordForward(taken, lenBefore);
    return this.engine.getCurrentNode();
  }

  /** Continue to next node (info nodes) */
  continueToNext(): DecisionNode | null {
    const currentNode = this.engine.getCurrentNode();
    if (!currentNode) return null;

    const lenBefore = this.cardStack.length;
    const taken: ForwardStep = { nodeId: currentNode.id, kind: 'continue' };

    // Push info card to answered stack (no selection)
    this.cardStack.push({
      nodeId: currentNode.id,
      node: currentNode,
    });

    this.engine.continueToNext();
    this.autoSkipIfNeeded();
    this.recordForward(taken, lenBefore);
    return this.engine.getCurrentNode();
  }

  /**
   * Continue from an input node, recording the user's checkbox selections in
   * the session answers. Mutates the live session via getSession() so the
   * engine's persistence picks it up on the next saveSession() inside
   * continueToNext().
   */
  continueWithInput(values: string[]): DecisionNode | null {
    const currentNode = this.engine.getCurrentNode();
    if (!currentNode) return null;

    const lenBefore = this.cardStack.length;
    const taken: ForwardStep = { nodeId: currentNode.id, kind: 'input', values: [...values] };
    const session = this.engine.getSession();
    if (session) {
      session.answers[currentNode.id] = values;
    }

    this.cardStack.push({
      nodeId: currentNode.id,
      node: currentNode,
      selectedLabel: values.length > 0 ? values.join(', ') : undefined,
    });

    this.engine.continueToNext();
    this.autoSkipIfNeeded();
    this.recordForward(taken, lenBefore);
    return this.engine.getCurrentNode();
  }

  /** Tell the forward memory a forward move happened (the cards auto-skipped after it are the entries past the one just pushed). */
  private recordForward(taken: ForwardStep, lenBefore: number): void {
    const autoSkipped = this.cardStack.slice(lenBefore + 1).map(e => e.nodeId);
    this.forward.recordAdvance(taken, autoSkipped, this.engine.getCurrentNode()?.id ?? null);
  }

  /** Skippable info nodes are passed automatically in expert mode, except safety-level cards, which the clinician must see. */
  private skipsAutomatically(node: DecisionNode): boolean {
    return !!(node.skippable && node.type === 'info' && node.next && !node.safetyLevel);
  }

  /** A critical safety card: Next and swipe never pass it; the clinician taps its own Continue. */
  private heldBySafety(node: DecisionNode): boolean {
    return node.type === 'info' && !!node.next && node.safetyLevel === 'critical';
  }

  get forwardSize(): number {
    return this.forward.size;
  }

  /** Auto-skip skippable info nodes for expert mode */
  private autoSkipIfNeeded(): void {
    let skips = 0;
    while (skips < 20) {
      const node = this.engine.getCurrentNode();
      if (!node) break;
      if (this.skipsAutomatically(node)) {
        this.cardStack.push({ nodeId: node.id, node, autoAdvanced: true });
        this.engine.continueToNext();
        skips++;
      } else {
        break;
      }
    }
  }

  /** Go back one step */
  goBack(): DecisionNode | null {
    if (this.cardStack.length > 0) {
      const entry = this.cardStack.pop()!;
      const step = this.stepFor(entry);
      if (step) this.forward.push(step); else this.forward.clear();
    }
    return this.engine.goBack();
  }

  /**
   * Back for a card with no history behind it (landed on from search or a link): the card before it in the consult's
   * own order (see natural-nav.ts). Null when history can do the step, or when this is the first card.
   */
  naturalBackId(entryId: string, startId: string | null): string | null {
    const cur = this.engine.getCurrentNode();
    if (!cur || this.engine.canGoBack()) return null;
    return naturalPreviousId(this.engine.getAllNodes(), cur.id, entryId, startId ? [startId] : []);
  }

  /** Take that step. The way forward from the earlier card is remembered, so Next returns here. */
  goBackNatural(entryId: string, startId: string | null): DecisionNode | null {
    const prevId = this.naturalBackId(entryId, startId);
    const cur = this.engine.getCurrentNode();
    const prev = prevId ? this.engine.getNode(prevId) : null;
    if (!prevId || !prev || !cur) return null;
    const optionIndex = prev.options?.findIndex(o => o.next === cur.id) ?? -1;
    this.forward.clear();
    if (optionIndex >= 0) this.forward.push({ nodeId: prevId, kind: 'option', optionIndex, label: prev.options![optionIndex].label });
    else if (prev.type === 'info' && prev.next === cur.id) this.forward.push({ nodeId: prevId, kind: 'continue' });
    this.cardStack = [];
    return this.engine.stepToPrevious(prevId);
  }

  /** First card of section `mod`, or null when the section has no cards. */
  sectionFirstId(mod: number, entryId: string): string | null {
    return sectionFirstId(this.engine.getAllNodes(), mod, entryId);
  }

  /** The step that carried the clinician past this card, or null when none is known (an answerless landing card). */
  private stepFor(entry: CardEntry): ForwardStep | null {
    if (entry.autoAdvanced) return { nodeId: entry.nodeId, kind: 'continue' };
    if (entry.selectedOptionIndex !== undefined) {
      const label = entry.node.options?.[entry.selectedOptionIndex]?.label;
      return label === undefined ? null : { nodeId: entry.nodeId, kind: 'option', optionIndex: entry.selectedOptionIndex, label };
    }
    if (entry.node.type === 'input') {
      const ans = this.engine.getSession()?.answers[entry.nodeId];
      return { nodeId: entry.nodeId, kind: 'input', values: Array.isArray(ans) ? ans.map(String) : [] };
    }
    if (entry.node.type === 'info' && !(entry.node.options && entry.node.options.length > 0)) {
      return { nodeId: entry.nodeId, kind: 'continue' };
    }
    return null;
  }

  peekForward(): ForwardStep | null {
    return this.forward.peek(this.engine.getCurrentNode()?.id ?? null);
  }

  forwardState(): ForwardState {
    const node = this.engine.getCurrentNode();
    return forwardStateFor(node, this.peekForward(), !!node && this.heldBySafety(node));
  }

  /** Re-apply the remembered answer (or Continue). Returns null when there is nothing safe to redo. */
  redo(): DecisionNode | null {
    const st = this.forwardState();
    if (st.kind === 'redo') return this.selectOption(st.optionIndex);
    if (st.kind === 'continue') return this.continueToNext();
    return null;
  }

  /** Reset to beginning */
  reset(entryNodeId: string): DecisionNode | null {
    this.cardStack = [];
    this.forward.clear();
    return this.engine.goToEntry(entryNodeId);
  }

  /** Jump to a specific node (clears history) */
  jumpToNode(nodeId: string): DecisionNode | null {
    this.cardStack = [];
    this.forward.clear();
    return this.engine.jumpToNode(nodeId);
  }

  /** Land on a node without erasing answers or history (see TreeEngine.landOnNode); keeps cardStack in step with history. */
  landOnNode(nodeId: string): DecisionNode | null {
    this.forward.clear();
    const before = this.engine.getSession();
    const prevLen = before ? before.history.length : 0;
    const left = before ? before.currentNodeId : '';
    const wasEmpty = !before || (prevLen === 0 && Object.keys(before.answers).length === 0);
    const node = this.engine.landOnNode(nodeId);
    if (!node) return null;
    if (wasEmpty) { this.cardStack = []; return node; }
    const after = this.engine.getSession();
    if (after && after.history.length > prevLen) {
      const leftNode = this.engine.getNode(left);
      if (leftNode) this.cardStack.push({ nodeId: left, node: leftNode });
    }
    return node;
  }

  /** Get the full card stack (answered cards only) */
  getCardStack(): CardEntry[] {
    return this.cardStack;
  }

  /** Get the current active node */
  getCurrentNode(): DecisionNode | null {
    return this.engine.getCurrentNode();
  }

  /** Get the underlying engine (for session access, answer history, etc.) */
  getEngine(): TreeEngine {
    return this.engine;
  }

  /** Check if we can go back */
  canGoBack(): boolean {
    return this.engine.canGoBack();
  }

  /** Get a node by ID */
  getNode(nodeId: string): DecisionNode | null {
    return this.engine.getNode(nodeId);
  }
}
