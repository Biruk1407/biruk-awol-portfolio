/**
 * MEMORY POOL ALLOCATOR
 * Custom memory pool implementation in C++
 * For performance-critical applications
 */

#include <iostream>
#include <vector>
#include <cstddef>

template<typename T, size_t PoolSize = 100>
class MemoryPool {
private:
    // Memory block union - either contains object or pointer to next free block
    union Block {
        T object;
        Block* next;
    };

    Block* pool;           // Raw memory pool
    Block* freeList;       // Head of free list
    std::vector<Block*> allocated; // Track allocated blocks for cleanup

public:
    // Constructor - allocate raw memory and initialize free list
    MemoryPool() {
        // Allocate raw memory block
        pool = static_cast<Block*>(::operator new(PoolSize * sizeof(Block)));
        
        // Initialize free list
        freeList = pool;
        for (size_t i = 0; i < PoolSize - 1; ++i) {
            pool[i].next = &pool[i + 1];
        }
        pool[PoolSize - 1].next = nullptr;
    }

    // Destructor - cleanup allocated objects and free memory
    ~MemoryPool() {
        // Call destructors for allocated objects
        for (Block* block : allocated) {
            block->object.~T();
        }
        // Free raw memory
        ::operator delete(pool);
    }

    // Allocate memory for an object and construct it
    template<typename... Args>
    T* allocate(Args&&... args) {
        if (!freeList) {
            throw std::bad_alloc();
        }

        // Get block from free list
        Block* block = freeList;
        freeList = freeList->next;

        // Construct object in place
        new (&block->object) T(std::forward<Args>(args)...);
        allocated.push_back(block);

        return &block->object;
    }

    // Deallocate memory and destroy object
    void deallocate(T* ptr) {
        if (!ptr) return;

        // Find block containing this pointer
        Block* block = reinterpret_cast<Block*>(ptr);
        
        // Destroy object
        block->object.~T();
        
        // Return to free list
        block->next = freeList;
        freeList = block;

        // Remove from allocated vector
        for (auto it = allocated.begin(); it != allocated.end(); ++it) {
            if (*it == block) {
                allocated.erase(it);
                break;
            }
        }
    }

    // Get number of available blocks
    size_t available() const {
        size_t count = 0;
        Block* current = freeList;
        while (current) {
            ++count;
            current = current->next;
        }
        return count;
    }

    // Get number of used blocks
    size_t used() const {
        return allocated.size();
    }
};

// Example usage
struct Point {
    int x, y;
    
    Point(int x_, int y_) : x(x_), y(y_) {
        std::cout << "Point created: (" << x << ", " << y << ")\n";
    }
    
    ~Point() {
        std::cout << "Point destroyed: (" << x << ", " << y << ")\n";
    }
};

int main() {
    // Create memory pool for Point objects
    MemoryPool<Point, 10> pointPool;
    
    // Allocate points
    Point* p1 = pointPool.allocate(1, 2);
    Point* p2 = pointPool.allocate(3, 4);
    Point* p3 = pointPool.allocate(5, 6);
    
    std::cout << "Used: " << pointPool.used() 
              << ", Available: " << pointPool.available() << "\n";
    
    // Deallocate one
    pointPool.deallocate(p2);
    
    std::cout << "After deallocation:\n";
    std::cout << "Used: " << pointPool.used() 
              << ", Available: " << pointPool.available() << "\n";
    
    return 0;
}