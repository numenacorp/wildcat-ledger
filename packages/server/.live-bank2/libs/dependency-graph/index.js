"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DepGraphCycleError = exports.DepGraph = void 0;
function createDFS(edges, leavesOnly, result, circular) {
    const visited = {};
    return function (start) {
        if (visited[start]) {
            return;
        }
        const inCurrentPath = {};
        const currentPath = [];
        const todo = [];
        todo.push({ node: start, processed: false });
        while (todo.length > 0) {
            const current = todo[todo.length - 1];
            const processed = current.processed;
            const node = current.node;
            if (!processed) {
                if (visited[node]) {
                    todo.pop();
                    continue;
                }
                else if (inCurrentPath[node]) {
                    if (circular) {
                        todo.pop();
                        continue;
                    }
                    currentPath.push(node);
                    throw new exports.DepGraphCycleError(currentPath);
                }
                inCurrentPath[node] = true;
                currentPath.push(node);
                const nodeEdges = edges[node];
                for (let i = nodeEdges.length - 1; i >= 0; i--) {
                    todo.push({ node: nodeEdges[i], processed: false });
                }
                current.processed = true;
            }
            else {
                todo.pop();
                currentPath.pop();
                inCurrentPath[node] = false;
                visited[node] = true;
                if (!leavesOnly || edges[node].length === 0) {
                    result.push(node);
                }
            }
        }
    };
}
class DepGraph {
    constructor(opts) {
        this.nodes = {};
        this.outgoingEdges = {};
        this.incomingEdges = {};
        this.circular = opts && !!opts.circular;
    }
    static fromArray(items, options = {
        itemId: 'id',
        parentItemId: 'parent_id',
    }) {
        const depGraph = new DepGraph();
        items.forEach((item) => {
            depGraph.addNode(item[options.itemId], item);
        });
        items.forEach((item) => {
            if (item[options.parentItemId]) {
                depGraph.addDependency(item[options.parentItemId], item[options.itemId]);
            }
        });
        return depGraph;
    }
    size() {
        return Object.keys(this.nodes).length;
    }
    addNode(node, data) {
        if (!this.hasNode(node)) {
            if (arguments.length === 2) {
                this.nodes[node] = data;
            }
            else {
                this.nodes[node] = node;
            }
            this.outgoingEdges[node] = [];
            this.incomingEdges[node] = [];
        }
    }
    removeNode(node) {
        if (this.hasNode(node)) {
            delete this.nodes[node];
            delete this.outgoingEdges[node];
            delete this.incomingEdges[node];
            [this.incomingEdges, this.outgoingEdges].forEach((edgeList) => {
                Object.keys(edgeList).forEach((key) => {
                    const idx = edgeList[key].indexOf(node);
                    if (idx >= 0) {
                        edgeList[key].splice(idx, 1);
                    }
                });
            });
        }
    }
    hasNode(node) {
        return this.nodes.hasOwnProperty(node);
    }
    getNodeData(node) {
        if (this.hasNode(node)) {
            return this.nodes[node];
        }
        else {
            throw new Error('Node does not exist: ' + node);
        }
    }
    setNodeData(node, data) {
        if (this.hasNode(node)) {
            this.nodes[node] = data;
        }
        else {
            throw new Error('Node does not exist: ' + node);
        }
    }
    addDependency(from, to) {
        if (!this.hasNode(from)) {
            throw new Error('Node does not exist: ' + from);
        }
        if (!this.hasNode(to)) {
            throw new Error('Node does not exist: ' + to);
        }
        if (this.outgoingEdges[from].indexOf(to) === -1) {
            this.outgoingEdges[from].push(to);
        }
        if (this.incomingEdges[to].indexOf(from) === -1) {
            this.incomingEdges[to].push(from);
        }
        return true;
    }
    removeDependency(from, to) {
        let idx;
        if (this.hasNode(from)) {
            idx = this.outgoingEdges[from].indexOf(to);
            if (idx >= 0) {
                this.outgoingEdges[from].splice(idx, 1);
            }
        }
        if (this.hasNode(to)) {
            idx = this.incomingEdges[to].indexOf(from);
            if (idx >= 0) {
                this.incomingEdges[to].splice(idx, 1);
            }
        }
    }
    clone() {
        const result = new DepGraph();
        const keys = Object.keys(this.nodes);
        keys.forEach((n) => {
            result.nodes[n] = this.nodes[n];
            result.outgoingEdges[n] = this.outgoingEdges[n].slice(0);
            result.incomingEdges[n] = this.incomingEdges[n].slice(0);
        });
        return result;
    }
    dependenciesOf(node, leavesOnly) {
        if (this.hasNode(node)) {
            const result = [];
            const DFS = createDFS(this.outgoingEdges, leavesOnly, result, this.circular);
            DFS(node);
            const idx = result.indexOf(node);
            if (idx >= 0) {
                result.splice(idx, 1);
            }
            return result;
        }
        else {
            throw new Error('Node does not exist: ' + node);
        }
    }
    dependantsOf(node, leavesOnly) {
        if (this.hasNode(node)) {
            const result = [];
            const DFS = createDFS(this.incomingEdges, leavesOnly, result, this.circular);
            DFS(node);
            const idx = result.indexOf(node);
            if (idx >= 0) {
                result.splice(idx, 1);
            }
            return result;
        }
        else {
            throw new Error('Node does not exist: ' + node);
        }
    }
    overallOrder(leavesOnly) {
        const result = [];
        const keys = Object.keys(this.nodes);
        if (keys.length === 0) {
            return result;
        }
        else {
            if (!this.circular) {
                const CycleDFS = createDFS(this.outgoingEdges, false, [], this.circular);
                keys.forEach((n) => {
                    CycleDFS(n);
                });
            }
            const DFS = createDFS(this.outgoingEdges, leavesOnly, result, this.circular);
            keys
                .filter((node) => {
                return this.incomingEdges[node].length === 0;
            })
                .forEach((n) => {
                DFS(n);
            });
            if (this.circular) {
                keys
                    .filter((node) => {
                    return result.indexOf(node) === -1;
                })
                    .forEach((n) => {
                    DFS(n);
                });
            }
            return result;
        }
    }
    mapNodes(_mapper) { }
}
exports.DepGraph = DepGraph;
exports.DepGraphCycleError = function (cyclePath) {
    const message = 'Dependency Cycle Found: ' + cyclePath.join(' -> ');
    const instance = new Error(message);
    instance.cyclePath = cyclePath;
    Object.setPrototypeOf(instance, Object.getPrototypeOf(this));
    if (Error.captureStackTrace) {
        Error.captureStackTrace(instance, exports.DepGraphCycleError);
    }
    return instance;
};
exports.DepGraphCycleError.prototype = Object.create(Error.prototype, {
    constructor: {
        value: Error,
        enumerable: false,
        writable: true,
        configurable: true,
    },
});
Object.setPrototypeOf(exports.DepGraphCycleError, Error);
exports.default = DepGraph;
//# sourceMappingURL=index.js.map