"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortFinancialReportNodesTree = exports.sortFinancialReportNodes = exports.compareFinancialReportSortValues = void 0;
const compareFinancialReportSortValues = (valueA, valueB) => {
    if (typeof valueA === 'string' && typeof valueB === 'string') {
        return valueA.localeCompare(valueB, undefined, {
            numeric: true,
            sensitivity: 'base',
        });
    }
    return (Number(valueA) || 0) - (Number(valueB) || 0);
};
exports.compareFinancialReportSortValues = compareFinancialReportSortValues;
const sortFinancialReportNodes = (nodes, accessor, sortOrder = 'asc') => {
    if (!accessor) {
        return nodes;
    }
    const direction = sortOrder === 'desc' ? -1 : 1;
    return [...nodes].sort((nodeA, nodeB) => {
        const comparison = (0, exports.compareFinancialReportSortValues)(accessor(nodeA), accessor(nodeB));
        return comparison !== 0 ? comparison * direction : 0;
    });
};
exports.sortFinancialReportNodes = sortFinancialReportNodes;
const sortFinancialReportNodeChildren = (node, isSortableNode, accessor, sortOrder) => {
    const children = node.children;
    if (!children?.length) {
        return node;
    }
    const sortedSortableChildren = (0, exports.sortFinancialReportNodes)(children.filter(isSortableNode), accessor, sortOrder);
    let sortedIndex = 0;
    const nextChildren = children.map((child) => {
        const nextChild = isSortableNode(child)
            ? sortedSortableChildren[sortedIndex++]
            : child;
        return sortFinancialReportNodeChildren(nextChild, isSortableNode, accessor, sortOrder);
    });
    return {
        ...node,
        children: nextChildren,
    };
};
const sortFinancialReportNodesTree = (nodes, isSortableNode, accessor, sortOrder = 'asc') => {
    if (!accessor) {
        return nodes;
    }
    return nodes.map((node) => sortFinancialReportNodeChildren(node, isSortableNode, accessor, sortOrder));
};
exports.sortFinancialReportNodesTree = sortFinancialReportNodesTree;
//# sourceMappingURL=Sorting.utils.js.map