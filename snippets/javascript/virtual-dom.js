// virtual-dom.js placeholder
/**
 * SIMPLE VIRTUAL DOM IMPLEMENTATION
 * Demonstrating how React's virtual DOM works
 */

class VNode {
    constructor(tag, props, children) {
        this.tag = tag;
        this.props = props || {};
        this.children = children || [];
        this.key = props?.key;
    }
}

class VirtualDOM {
    // Create virtual DOM element
    createElement(tag, props, ...children) {
        return new VNode(tag, props, children);
    }

    // Render virtual node to real DOM
    render(vnode) {
        if (typeof vnode === 'string') {
            return document.createTextNode(vnode);
        }

        const element = document.createElement(vnode.tag);

        // Set properties
        if (vnode.props) {
            Object.entries(vnode.props).forEach(([key, value]) => {
                if (key.startsWith('on') && typeof value === 'function') {
                    element.addEventListener(key.slice(2).toLowerCase(), value);
                } else if (key === 'className') {
                    element.setAttribute('class', value);
                } else if (key === 'style' && typeof value === 'object') {
                    Object.assign(element.style, value);
                } else {
                    element.setAttribute(key, value);
                }
            });
        }

        // Render children
        vnode.children.forEach(child => {
            element.appendChild(this.render(child));
        });

        return element;
    }

    // Diff two virtual nodes
    diff(oldVNode, newVNode) {
        const patches = [];

        if (!oldVNode && newVNode) {
            // Node added
            patches.push({ type: 'ADD', node: newVNode });
        } else if (oldVNode && !newVNode) {
            // Node removed
            patches.push({ type: 'REMOVE' });
        } else if (typeof oldVNode === 'string' || typeof newVNode === 'string') {
            if (oldVNode !== newVNode) {
                patches.push({ type: 'TEXT', node: newVNode });
            }
        } else if (oldVNode.tag !== newVNode.tag) {
            // Different tags - replace
            patches.push({ type: 'REPLACE', node: newVNode });
        } else {
            // Same tag - diff props and children
            const propPatches = this.diffProps(oldVNode.props, newVNode.props);
            if (propPatches.length) {
                patches.push({ type: 'PROPS', patches: propPatches });
            }

            const childPatches = this.diffChildren(
                oldVNode.children,
                newVNode.children
            );
            if (childPatches.length) {
                patches.push({ type: 'CHILDREN', patches: childPatches });
            }
        }

        return patches;
    }

    // Diff properties
    diffProps(oldProps = {}, newProps = {}) {
        const patches = [];

        // Find changed or new props
        Object.entries(newProps).forEach(([key, value]) => {
            if (oldProps[key] !== value) {
                patches.push({ type: 'SET', key, value });
            }
        });

        // Find removed props
        Object.keys(oldProps).forEach(key => {
            if (!(key in newProps)) {
                patches.push({ type: 'REMOVE', key });
            }
        });

        return patches;
    }

    // Diff children (simplified - no keyed reconciliation)
    diffChildren(oldChildren = [], newChildren = []) {
        const patches = [];
        const maxLength = Math.max(oldChildren.length, newChildren.length);

        for (let i = 0; i < maxLength; i++) {
            const childPatches = this.diff(oldChildren[i], newChildren[i]);
            if (childPatches.length) {
                patches.push({ index: i, patches: childPatches });
            }
        }

        return patches;
    }

    // Apply patches to real DOM
    patch(parent, patches, index = 0) {
        const element = parent.childNodes[index];

        patches.forEach(patch => {
            switch (patch.type) {
                case 'ADD':
                    parent.appendChild(this.render(patch.node));
                    break;

                case 'REMOVE':
                    parent.removeChild(element);
                    break;

                case 'TEXT':
                    element.textContent = patch.node;
                    break;

                case 'REPLACE':
                    parent.replaceChild(this.render(patch.node), element);
                    break;

                case 'PROPS':
                    patch.patches.forEach(propPatch => {
                        if (propPatch.type === 'SET') {
                            if (propPatch.key.startsWith('on')) {
                                const event = propPatch.key.slice(2).toLowerCase();
                                element.addEventListener(event, propPatch.value);
                            } else {
                                element.setAttribute(propPatch.key, propPatch.value);
                            }
                        } else if (propPatch.type === 'REMOVE') {
                            element.removeAttribute(propPatch.key);
                        }
                    });
                    break;

                case 'CHILDREN':
                    patch.patches.forEach(childPatch => {
                        this.patch(element, childPatch.patches, childPatch.index);
                    });
                    break;
            }
        });
    }
}

// Example usage
const vdom = new VirtualDOM();

// Create virtual DOM
const app = vdom.createElement('div', { className: 'app' },
    vdom.createElement('h1', {}, 'Hello Virtual DOM'),
    vdom.createElement('p', { style: { color: 'blue' } }, 'This is awesome')
);

// Render to real DOM
const root = document.getElementById('root');
root.appendChild(vdom.render(app));