/**
 * CODE SNIPPETS DATA
 * Code examples for the carousel
 */

const codeSnippetsData = [
    {
        id: 1,
        title: 'Memory Pool Allocator in C++',
        language: 'cpp',
        description: 'Custom memory pool implementation for efficient allocation',
        code: `template<typename T, size_t PoolSize = 100>
class MemoryPool {
private:
    union Slot {
        T element;
        Slot* next;
    };

    Slot* pool;
    Slot* freeList;
    std::vector<Slot*> allocations;

public:
    MemoryPool() {
        pool = static_cast<Slot*>(::operator new(PoolSize * sizeof(Slot)));
        freeList = pool;
        
        for (size_t i = 0; i < PoolSize - 1; ++i) {
            pool[i].next = &pool[i + 1];
        }
        pool[PoolSize - 1].next = nullptr;
    }

    ~MemoryPool() {
        for (auto slot : allocations) {
            slot->element.~T();
        }
        ::operator delete(pool);
    }

    template<typename... Args>
    T* allocate(Args&&... args) {
        if (!freeList) throw std::bad_alloc();
        
        Slot* slot = freeList;
        freeList = freeList->next;
        
        new (&slot->element) T(std::forward<Args>(args)...);
        allocations.push_back(slot);
        
        return &slot->element;
    }

    void deallocate(T* ptr) {
        if (!ptr) return;
        
        Slot* slot = reinterpret_cast<Slot*>(ptr);
        slot->element.~T();
        
        slot->next = freeList;
        freeList = slot;
    }
};`,
        project: 'Memory Pool Allocator',
        author: 'Biruk Awol',
        date: '2024-01-05'
    },
    {
        id: 2,
        title: 'Thread Pool Implementation',
        language: 'cpp',
        description: 'Reusable thread pool for concurrent task processing',
        code: `class ThreadPool {
private:
    std::vector<std::thread> workers;
    std::queue<std::function<void()>> tasks;
    std::mutex queueMutex;
    std::condition_variable condition;
    bool stop;

public:
    ThreadPool(size_t threads) : stop(false) {
        for(size_t i = 0; i < threads; ++i) {
            workers.emplace_back([this] {
                while(true) {
                    std::function<void()> task;
                    {
                        std::unique_lock<std::mutex> lock(this->queueMutex);
                        this->condition.wait(lock, [this] {
                            return this->stop || !this->tasks.empty();
                        });
                        
                        if(this->stop && this->tasks.empty())
                            return;
                            
                        task = std::move(this->tasks.front());
                        this->tasks.pop();
                    }
                    task();
                }
            });
        }
    }

    template<class F, class... Args>
    auto enqueue(F&& f, Args&&... args) 
        -> std::future<typename std::result_of<F(Args...)>::type> {
        
        using return_type = typename std::result_of<F(Args...)>::type;
        
        auto task = std::make_shared<std::packaged_task<return_type()>>(
            std::bind(std::forward<F>(f), std::forward<Args>(args)...)
        );
        
        std::future<return_type> result = task->get_future();
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            if(stop) throw std::runtime_error("enqueue on stopped ThreadPool");
            tasks.emplace([task](){ (*task)(); });
        }
        condition.notify_one();
        return result;
    }

    ~ThreadPool() {
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            stop = true;
        }
        condition.notify_all();
        for(std::thread &worker: workers) {
            worker.join();
        }
    }
};`,
        project: 'Thread Pool Library',
        author: 'Biruk Awol',
        date: '2024-02-01'
    },
    {
        id: 3,
        title: 'Student Management System - Core Logic',
        language: 'javascript',
        description: 'CRUD operations with local storage',
        code: `class StudentManager {
    constructor() {
        this.students = [];
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.render();
    }

    addStudent(student) {
        const newStudent = {
            id: Date.now(),
            name: student.name,
            age: student.age,
            grade: student.grade,
            email: student.email,
            createdAt: new Date().toISOString()
        };
        
        this.students.push(newStudent);
        this.saveToStorage();
        this.render();
        return newStudent;
    }

    deleteStudent(id) {
        this.students = this.students.filter(s => s.id !== id);
        this.saveToStorage();
        this.render();
    }

    searchStudents(query) {
        return this.students.filter(s => 
            s.name.toLowerCase().includes(query.toLowerCase()) ||
            s.email.toLowerCase().includes(query.toLowerCase())
        );
    }

    saveToStorage() {
        localStorage.setItem('students', JSON.stringify(this.students));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('students');
        this.students = stored ? JSON.parse(stored) : [];
    }

    render() {
        console.log('Rendering', this.students.length, 'students');
    }
}`,
        project: 'Student Management System',
        author: 'Biruk Awol',
        date: '2023-12-15'
    },
    {
        id: 4,
        title: 'Hotel Room Availability Checker',
        language: 'javascript',
        description: 'Real-time availability checking with date validation',
        code: `class HotelManager {
    constructor() {
        this.rooms = this.initializeRooms();
        this.bookings = [];
    }

    initializeRooms() {
        return [
            { id: 101, type: 'single', price: 100 },
            { id: 102, type: 'single', price: 100 },
            { id: 201, type: 'double', price: 150 },
            { id: 202, type: 'double', price: 150 },
            { id: 301, type: 'suite', price: 250 }
        ];
    }

    checkAvailability(checkIn, checkOut, roomType) {
        const requestedRooms = this.rooms.filter(r => r.type === roomType);
        const bookedRoomIds = this.bookings
            .filter(b => this.isOverlapping(b, checkIn, checkOut))
            .map(b => b.roomId);
            
        return requestedRooms.filter(r => !bookedRoomIds.includes(r.id));
    }

    isOverlapping(booking, checkIn, checkOut) {
        const bookingStart = new Date(booking.checkIn);
        const bookingEnd = new Date(booking.checkOut);
        const newStart = new Date(checkIn);
        const newEnd = new Date(checkOut);
        
        return (newStart < bookingEnd && newEnd > bookingStart);
    }

    createBooking(roomId, customer, checkIn, checkOut) {
        if (!this.checkAvailability(checkIn, checkOut, roomId)) {
            throw new Error('Room not available');
        }
        
        const booking = {
            id: Date.now(),
            roomId,
            customer,
            checkIn,
            checkOut,
            totalPrice: this.calculatePrice(roomId, checkIn, checkOut),
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };
        
        this.bookings.push(booking);
        return booking;
    }
}`,
        project: 'Lucy Hotel Management System',
        author: 'Biruk Awol',
        date: '2024-01-20'
    }
];

// Export for use
window.codeSnippetsData = codeSnippetsData;