// myMedKitt — Consult Flow Controller
// Thin wrapper around TreeEngine that maintains a cardStack[] for rendering
// all answered + current cards simultaneously. TreeEngine is UNCHANGED.
import { TreeEngine } from './tree-engine.js';
export class ConsultFlowController {
    constructor(nodes, consultTitle = '') {
        this.cardStack = [];
        this.engine = new TreeEngine(nodes);
        // Display snapshot saved beside the session so Home can list open consults without loading a tree.
        // Strings are copied verbatim from the tree data.
        this.engine.setDisplayProvider((session) => {
            let lastQuestion = null;
            let lastAnswer = null;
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
    startConsult(treeId, entryNodeId) {
        this.engine.startTree(treeId, entryNodeId);
        this.cardStack = [];
        // Don't add current node to stack — it's rendered separately as the active card
    }
    /** Restore session: rebuild card stack from engine history + answers */
    restoreSession(treeId) {
        const restored = this.engine.restoreSession(treeId);
        if (!restored)
            return false;
        this.cardStack = [];
        const session = this.engine.getSession();
        if (!session)
            return false;
        // Reconstruct stack from history
        for (const nodeId of session.history) {
            const node = this.engine.getNode(nodeId);
            if (!node)
                continue;
            const answerLabel = session.answers[nodeId];
            let selectedIndex;
            let selectedLabel;
            if (answerLabel !== undefined) {
                if (Array.isArray(answerLabel)) {
                    // Input node with checkbox-group selections
                    selectedLabel = answerLabel.join(', ');
                }
                else {
                    selectedLabel = String(answerLabel);
                    if (node.options) {
                        // Find matching option index for question nodes
                        const idx = node.options.findIndex(o => o.label === selectedLabel);
                        if (idx !== -1)
                            selectedIndex = idx;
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
    snapshotSession() {
        const session = this.engine.getSession();
        return session ? JSON.parse(JSON.stringify(session)) : null;
    }
    /** Put a snapshot back into the persisted session and rebuild the card stack from it. */
    restoreSnapshot(treeId, snapshot) {
        this.engine.adoptSession(snapshot);
        return this.restoreSession(treeId);
    }
    /** Select an option on the current (active) card */
    selectOption(optionIndex) {
        const currentNode = this.engine.getCurrentNode();
        if (!currentNode)
            return null;
        const selectedLabel = currentNode.options?.[optionIndex]?.label;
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
        return this.engine.getCurrentNode();
    }
    /** Continue to next node (info nodes) */
    continueToNext() {
        const currentNode = this.engine.getCurrentNode();
        if (!currentNode)
            return null;
        // Push info card to answered stack (no selection)
        this.cardStack.push({
            nodeId: currentNode.id,
            node: currentNode,
        });
        this.engine.continueToNext();
        this.autoSkipIfNeeded();
        return this.engine.getCurrentNode();
    }
    /**
     * Continue from an input node, recording the user's checkbox selections in
     * the session answers. Mutates the live session via getSession() so the
     * engine's persistence picks it up on the next saveSession() inside
     * continueToNext().
     */
    continueWithInput(values) {
        const currentNode = this.engine.getCurrentNode();
        if (!currentNode)
            return null;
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
        return this.engine.getCurrentNode();
    }
    /** Auto-skip skippable info nodes for expert mode */
    autoSkipIfNeeded() {
        let skips = 0;
        while (skips < 20) {
            const node = this.engine.getCurrentNode();
            if (!node)
                break;
            if (node.skippable && node.type === 'info' && node.next && !node.safetyLevel) {
                this.cardStack.push({ nodeId: node.id, node, autoAdvanced: true });
                this.engine.continueToNext();
                skips++;
            }
            else {
                break;
            }
        }
    }
    /** Go back one step */
    goBack() {
        if (this.cardStack.length > 0) {
            this.cardStack.pop();
        }
        return this.engine.goBack();
    }
    /** Reset to beginning */
    reset(entryNodeId) {
        this.cardStack = [];
        return this.engine.goToEntry(entryNodeId);
    }
    /** Jump to a specific node (clears history) */
    jumpToNode(nodeId) {
        this.cardStack = [];
        return this.engine.jumpToNode(nodeId);
    }
    /** Land on a node without erasing answers or history (see TreeEngine.landOnNode); keeps cardStack in step with history. */
    landOnNode(nodeId) {
        const before = this.engine.getSession();
        const prevLen = before ? before.history.length : 0;
        const left = before ? before.currentNodeId : '';
        const wasEmpty = !before || (prevLen === 0 && Object.keys(before.answers).length === 0);
        const node = this.engine.landOnNode(nodeId);
        if (!node)
            return null;
        if (wasEmpty) {
            this.cardStack = [];
            return node;
        }
        const after = this.engine.getSession();
        if (after && after.history.length > prevLen) {
            const leftNode = this.engine.getNode(left);
            if (leftNode)
                this.cardStack.push({ nodeId: left, node: leftNode });
        }
        return node;
    }
    /** Get the full card stack (answered cards only) */
    getCardStack() {
        return this.cardStack;
    }
    /** Get the current active node */
    getCurrentNode() {
        return this.engine.getCurrentNode();
    }
    /** Get the underlying engine (for session access, answer history, etc.) */
    getEngine() {
        return this.engine;
    }
    /** Check if we can go back */
    canGoBack() {
        return this.engine.canGoBack();
    }
    /** Get a node by ID */
    getNode(nodeId) {
        return this.engine.getNode(nodeId);
    }
}
