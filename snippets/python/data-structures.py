"""data-structures.py placeholder"""
"""
ADVANCED DATA STRUCTURES IMPLEMENTATION
Custom implementations of common data structures
Demonstrates Python's object-oriented capabilities
"""

from typing import Any, Optional, TypeVar, Generic
from collections.abc import Iterator
import time

T = TypeVar('T')

class LinkedList(Generic[T]):
    """Singly linked list implementation"""
    
    class Node:
        def __init__(self, data: T):
            self.data = data
            self.next: Optional[LinkedList.Node] = None
    
    def __init__(self):
        self.head: Optional[LinkedList.Node] = None
        self.tail: Optional[LinkedList.Node] = None
        self._size = 0
    
    def append(self, data: T) -> None:
        """Add element to the end"""
        node = self.Node(data)
        
        if not self.head:
            self.head = node
            self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        
        self._size += 1
    
    def prepend(self, data: T) -> None:
        """Add element to the beginning"""
        node = self.Node(data)
        
        if not self.head:
            self.head = node
            self.tail = node
        else:
            node.next = self.head
            self.head = node
        
        self._size += 1
    
    def insert(self, index: int, data: T) -> bool:
        """Insert at specific index"""
        if index < 0 or index > self._size:
            return False
        
        if index == 0:
            self.prepend(data)
        elif index == self._size:
            self.append(data)
        else:
            node = self.Node(data)
            current = self.head
            for _ in range(index - 1):
                current = current.next
            node.next = current.next
            current.next = node
            self._size += 1
        
        return True
    
    def delete(self, data: T) -> bool:
        """Delete first occurrence of data"""
        if not self.head:
            return False
        
        if self.head.data == data:
            self.head = self.head.next
            self._size -= 1
            return True
        
        current = self.head
        while current.next:
            if current.next.data == data:
                current.next = current.next.next
                self._size -= 1
                return True
            current = current.next
        
        return False
    
    def find(self, data: T) -> Optional[int]:
        """Find index of first occurrence"""
        current = self.head
        index = 0
        
        while current:
            if current.data == data:
                return index
            current = current.next
            index += 1
        
        return None
    
    def reverse(self) -> None:
        """Reverse the linked list"""
        prev = None
        current = self.head
        self.tail = self.head
        
        while current:
            next_temp = current.next
            current.next = prev
            prev = current
            current = next_temp
        
        self.head = prev
    
    def __iter__(self) -> Iterator[T]:
        current = self.head
        while current:
            yield current.data
            current = current.next
    
    def __len__(self) -> int:
        return self._size
    
    def __str__(self) -> str:
        return ' -> '.join(str(data) for data in self)


class BinarySearchTree(Generic[T]):
    """Binary Search Tree implementation"""
    
    class Node:
        def __init__(self, key: Any, value: T):
            self.key = key
            self.value = value
            self.left: Optional[BinarySearchTree.Node] = None
            self.right: Optional[BinarySearchTree.Node] = None
            self.height = 1
    
    def __init__(self):
        self.root: Optional[BinarySearchTree.Node] = None
        self._size = 0
    
    def insert(self, key: Any, value: T) -> None:
        """Insert key-value pair"""
        self.root = self._insert_recursive(self.root, key, value)
        self._size += 1
    
    def _insert_recursive(self, node: Optional[Node], key: Any, value: T) -> Node:
        if not node:
            return self.Node(key, value)
        
        if key < node.key:
            node.left = self._insert_recursive(node.left, key, value)
        elif key > node.key:
            node.right = self._insert_recursive(node.right, key, value)
        else:
            node.value = value  # Update existing key
        
        # Update height
        node.height = 1 + max(
            self._get_height(node.left),
            self._get_height(node.right)
        )
        
        return node
    
    def find(self, key: Any) -> Optional[T]:
        """Find value by key"""
        node = self._find_recursive(self.root, key)
        return node.value if node else None
    
    def _find_recursive(self, node: Optional[Node], key: Any) -> Optional[Node]:
        if not node or node.key == key:
            return node
        
        if key < node.key:
            return self._find_recursive(node.left, key)
        return self._find_recursive(node.right, key)
    
    def delete(self, key: Any) -> bool:
        """Delete node by key"""
        if not self.find(key):
            return False
        
        self.root = self._delete_recursive(self.root, key)
        self._size -= 1
        return True
    
    def _delete_recursive(self, node: Optional[Node], key: Any) -> Optional[Node]:
        if not node:
            return None
        
        if key < node.key:
            node.left = self._delete_recursive(node.left, key)
        elif key > node.key:
            node.right = self._delete_recursive(node.right, key)
        else:
            # Node with only one child or no child
            if not node.left:
                return node.right
            elif not node.right:
                return node.left
            
            # Node with two children - get inorder successor
            min_node = self._find_min(node.right)
            node.key = min_node.key
            node.value = min_node.value
            node.right = self._delete_recursive(node.right, min_node.key)
        
        return node
    
    def _find_min(self, node: Node) -> Node:
        """Find minimum key node"""
        current = node
        while current.left:
            current = current.left
        return current
    
    def _get_height(self, node: Optional[Node]) -> int:
        return node.height if node else 0
    
    def inorder_traversal(self) -> Iterator[tuple[Any, T]]:
        """Inorder traversal (sorted order)"""
        yield from self._inorder_recursive(self.root)
    
    def _inorder_recursive(self, node: Optional[Node]) -> Iterator[tuple[Any, T]]:
        if node:
            yield from self._inorder_recursive(node.left)
            yield (node.key, node.value)
            yield from self._inorder_recursive(node.right)
    
    def __len__(self) -> int:
        return self._size
    
    def __contains__(self, key: Any) -> bool:
        return self.find(key) is not None


class LRUCache:
    """Least Recently Used Cache implementation"""
    
    class Node:
        def __init__(self, key: Any, value: Any):
            self.key = key
            self.value = value
            self.prev: Optional[LRUCache.Node] = None
            self.next: Optional[LRUCache.Node] = None
    
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = {}
        
        # Dummy head and tail for doubly linked list
        self.head = self.Node(None, None)
        self.tail = self.Node(None, None)
        self.head.next = self.tail
        self.tail.prev = self.head
    
    def get(self, key: Any) -> Optional[Any]:
        """Get value and mark as recently used"""
        if key not in self.cache:
            return None
        
        node = self.cache[key]
        self._move_to_front(node)
        return node.value
    
    def put(self, key: Any, value: Any) -> None:
        """Add or update key-value pair"""
        if key in self.cache:
            node = self.cache[key]
            node.value = value
            self._move_to_front(node)
        else:
            if len(self.cache) >= self.capacity:
                self._evict_last()
            
            node = self.Node(key, value)
            self.cache[key] = node
            self._add_to_front(node)
    
    def _add_to_front(self, node: Node) -> None:
        """Add node right after head"""
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node
    
    def _remove_node(self, node: Node) -> None:
        """Remove node from linked list"""
        node.prev.next = node.next
        node.next.prev = node.prev
    
    def _move_to_front(self, node: Node) -> None:
        """Move existing node to front"""
        self._remove_node(node)
        self._add_to_front(node)
    
    def _evict_last(self) -> None:
        """Remove least recently used item"""
        if self.tail.prev == self.head:
            return
        
        last = self.tail.prev
        self._remove_node(last)
        del self.cache[last.key]
    
    def clear(self) -> None:
        """Clear cache"""
        self.cache.clear()
        self.head.next = self.tail
        self.tail.prev = self.head
    
    def __len__(self) -> int:
        return len(self.cache)
    
    def __contains__(self, key: Any) -> bool:
        return key in self.cache


# Example usage
if __name__ == '__main__':
    # Test LinkedList
    print("=== LinkedList ===")
    ll = LinkedList[int]()
    ll.append(1)
    ll.append(2)
    ll.append(3)
    ll.prepend(0)
    print(ll)  # 0 -> 1 -> 2 -> 3
    
    ll.reverse()
    print(ll)  # 3 -> 2 -> 1 -> 0
    
    # Test BinarySearchTree
    print("\n=== BinarySearchTree ===")
    bst = BinarySearchTree[str, str]()
    bst.insert("apple", "A fruit")
    bst.insert("banana", "Another fruit")
    bst.insert("cherry", "Yet another fruit")
    
    for key, value in bst.inorder_traversal():
        print(f"{key}: {value}")
    
    print(f"Find 'banana': {bst.find('banana')}")
    
    # Test LRUCache
    print("\n=== LRUCache ===")
    cache = LRUCache(3)
    cache.put(1, "one")
    cache.put(2, "two")
    cache.put(3, "three")
    
    print(cache.get(2))  # "two" - makes 2 most recent
    cache.put(4, "four")  # evicts 1
    
    print(cache.get(1))  # None - was evicted
    print(cache.get(3))  # "three"
    print(cache.get(4))  # "four"