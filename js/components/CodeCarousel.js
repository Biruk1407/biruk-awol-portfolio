/**
 * CODE CAROUSEL COMPONENT
 * Displays rotating code snippets from projects
 * Features syntax highlighting and copy functionality
 */

class CodeCarousel {
    constructor() {
        this.container = document.getElementById('code-carousel-inner');
        this.snippets = [
            {
                title: 'Student Management System - Core Logic',
                language: 'javascript',
                code: `// Student Management System
class StudentManager {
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
        // Render logic here
        console.log('Rendering', this.students.length, 'students');
    }
}

// Usage
const manager = new StudentManager();
manager.addStudent({
    name: 'John Doe',
    age: 20,
    grade: 'A',
    email: 'john@example.com'
});`,
                description: 'Core CRUD operations with local storage'
            },
            {
                title: 'Lucy Hotel - Room Availability System',
                language: 'javascript',
                code: `// Hotel Room Availability Manager
class HotelManager {
    constructor() {
        this.rooms = this.initializeRooms();
        this.bookings = [];
    }

    initializeRooms() {
        return [
            { id: 101, type: 'single', price: 100, amenities: ['wifi', 'tv'] },
            { id: 102, type: 'single', price: 100, amenities: ['wifi', 'tv'] },
            { id: 201, type: 'double', price: 150, amenities: ['wifi', 'tv', 'mini-bar'] },
            { id: 202, type: 'double', price: 150, amenities: ['wifi', 'tv', 'mini-bar'] },
            { id: 301, type: 'suite', price: 250, amenities: ['wifi', 'tv', 'mini-bar', 'jacuzzi'] }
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
            throw new Error('Room not available for selected dates');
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

    calculatePrice(roomId, checkIn, checkOut) {
        const room = this.rooms.find(r => r.id === roomId);
        const days = Math.ceil(
            (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
        );
        return room.price * days;
    }
}`,
                description: 'Hotel booking logic with availability checking'
            },
            {
                title: 'Smart Car Rental - Dynamic Pricing',
                language: 'javascript',
                code: `// Car Rental Pricing Engine
class RentalPricing {
    constructor() {
        this.baseRates = {
            'economy': 40,
            'compact': 55,
            'midsize': 70,
            'suv': 100,
            'luxury': 150
        };
        
        this.seasonalMultipliers = {
            'summer': 1.3,
            'holiday': 1.5,
            'weekend': 1.2,
            'normal': 1.0
        };
    }

    calculatePrice(car, startDate, endDate, customerType = 'regular') {
        const days = this.calculateDays(startDate, endDate);
        const basePrice = this.baseRates[car.category] * days;
        
        // Apply seasonal multiplier
        const season = this.getSeason(startDate);
        const seasonalMultiplier = this.seasonalMultipliers[season];
        
        // Apply loyalty discount
        const loyaltyDiscount = customerType === 'loyalty' ? 0.9 : 1.0;
        
        // Apply duration discount
        const durationDiscount = this.getDurationDiscount(days);
        
        // Calculate final price
        let finalPrice = basePrice * seasonalMultiplier * loyaltyDiscount * durationDiscount;
        
        // Add extras
        if (car.extras) {
            finalPrice += this.calculateExtras(car.extras, days);
        }
        
        return {
            basePrice,
            seasonalMultiplier,
            loyaltyDiscount,
            durationDiscount,
            finalPrice: Math.round(finalPrice * 100) / 100,
            breakdown: this.getPriceBreakdown(car, days)
        };
    }

    getDurationDiscount(days) {
        if (days >= 30) return 0.7;
        if (days >= 14) return 0.8;
        if (days >= 7) return 0.85;
        if (days >= 3) return 0.9;
        return 1.0;
    }

    getSeason(date) {
        const month = new Date(date).getMonth();
        // June-August = summer
        if (month >= 5 && month <= 7) return 'summer';
        // December = holiday
        if (month === 11) return 'holiday';
        return 'normal';
    }

    calculateDays(start, end) {
        return Math.ceil(
            (new Date(end) - new Date(start)) / (1000 * 60 * 60 * 24)
        ) + 1;
    }

    calculateExtras(extras, days) {
        const extraPrices = {
            'gps': 5,
            'insurance': 15,
            'childSeat': 3,
            'extraDriver': 10
        };
        
        return extras.reduce((total, extra) => 
            total + (extraPrices[extra] * days), 0);
    }

    getPriceBreakdown(car, days) {
        return {
            dailyRate: this.baseRates[car.category],
            numberOfDays: days,
            extras: car.extras || [],
            total: this.baseRates[car.category] * days
        };
    }
}

// Example usage
const pricing = new RentalPricing();
const quote = pricing.calculatePrice(
    { category: 'suv', extras: ['gps', 'insurance'] },
    '2024-06-01',
    '2024-06-07',
    'loyalty'
);
console.log('Price quote:', quote);`,
                description: 'Dynamic pricing engine with seasonal adjustments'
            },
            {
                title: 'C++ Memory Pool Implementation',
                language: 'cpp',
                code: `#include <iostream>
#include <vector>
#include <memory>

template<typename T, size_t PoolSize = 100>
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
        // Allocate raw memory
        pool = static_cast<Slot*>(::operator new(PoolSize * sizeof(Slot)));
        
        // Initialize free list
        freeList = pool;
        for (size_t i = 0; i < PoolSize - 1; ++i) {
            pool[i].next = &pool[i + 1];
        }
        pool[PoolSize - 1].next = nullptr;
    }

    ~MemoryPool() {
        // Clean up allocated objects
        for (auto slot : allocations) {
            slot->element.~T();
        }
        ::operator delete(pool);
    }

    template<typename... Args>
    T* allocate(Args&&... args) {
        if (!freeList) {
            throw std::bad_alloc();
        }

        // Get slot from free list
        Slot* slot = freeList;
        freeList = freeList->next;

        // Construct object
        new (&slot->element) T(std::forward<Args>(args)...);
        allocations.push_back(slot);

        return &slot->element;
    }

    void deallocate(T* ptr) {
        if (!ptr) return;

        // Find slot containing this pointer
        Slot* slot = reinterpret_cast<Slot*>(ptr);
        
        // Destroy object
        slot->element.~T();
        
        // Return to free list
        slot->next = freeList;
        freeList = slot;

        // Remove from allocations
        auto it = std::find(allocations.begin(), 
                           allocations.end(), slot);
        if (it != allocations.end()) {
            allocations.erase(it);
        }
    }

    size_t available() const {
        size_t count = 0;
        Slot* current = freeList;
        while (current) {
            ++count;
            current = current->next;
        }
        return count;
    }

    size_t used() const {
        return allocations.size();
    }
};

// Example usage
struct Point {
    int x, y;
    Point(int x_, int y_) : x(x_), y(y_) {
        std::cout << "Point created: " << x << "," << y << std::endl;
    }
    ~Point() {
        std::cout << "Point destroyed: " << x << "," << y << std::endl;
    }
};

int main() {
    MemoryPool<Point, 10> pointPool;
    
    // Allocate points
    Point* p1 = pointPool.allocate(1, 2);
    Point* p2 = pointPool.allocate(3, 4);
    Point* p3 = pointPool.allocate(5, 6);
    
    std::cout << "Used: " << pointPool.used() << std::endl;
    std::cout << "Available: " << pointPool.available() << std::endl;
    
    // Deallocate one
    pointPool.deallocate(p2);
    
    std::cout << "After deallocation:" << std::endl;
    std::cout << "Used: " << pointPool.used() << std::endl;
    std::cout << "Available: " << pointPool.available() << std::endl;
    
    return 0;
}`,
                description: 'Custom memory pool implementation in C++'
            },
            {
                title: 'Thread Pool in Modern C++',
                language: 'cpp',
                code: `#include <iostream>
#include <thread>
#include <vector>
#include <queue>
#include <functional>
#include <mutex>
#include <condition_variable>
#include <future>

class ThreadPool {
private:
    std::vector<std::thread> workers;
    std::queue<std::function<void()>> tasks;
    
    std::mutex queueMutex;
    std::condition_variable condition;
    bool stop;

public:
    ThreadPool(size_t threads) : stop(false) {
        for (size_t i = 0; i < threads; ++i) {
            workers.emplace_back([this] {
                while (true) {
                    std::function<void()> task;
                    
                    {
                        std::unique_lock<std::mutex> lock(this->queueMutex);
                        this->condition.wait(lock, [this] {
                            return this->stop || !this->tasks.empty();
                        });
                        
                        if (this->stop && this->tasks.empty()) {
                            return;
                        }
                        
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
            
            if (stop) {
                throw std::runtime_error("enqueue on stopped ThreadPool");
            }
            
            tasks.emplace([task]() { (*task)(); });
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
        
        for (std::thread &worker : workers) {
            worker.join();
        }
    }
};

// Example usage
int main() {
    ThreadPool pool(4);
    
    // Enqueue some tasks
    auto result1 = pool.enqueue([](int a, int b) {
        return a + b;
    }, 10, 20);
    
    auto result2 = pool.enqueue([](const std::string& msg) {
        std::this_thread::sleep_for(std::chrono::seconds(1));
        return "Processed: " + msg;
    }, "Hello World");
    
    // Get results
    std::cout << "Result 1: " << result1.get() << std::endl;
    std::cout << "Result 2: " << result2.get() << std::endl;
    
    // Process multiple tasks
    std::vector<std::future<int>> results;
    for (int i = 0; i < 10; ++i) {
        results.emplace_back(
            pool.enqueue([i] {
                std::this_thread::sleep_for(std::chrono::milliseconds(100));
                return i * i;
            })
        );
    }
    
    for (auto& result : results) {
        std::cout << result.get() << ' ';
    }
    std::cout << std::endl;
    
    return 0;
}`,
                description: 'Thread pool implementation for concurrent task processing'
            }
        ];
        
        this.currentIndex = 0;
        this.autoPlayInterval = null;
    }

    init() {
        if (!this.container) return;
        
        this.render();
        this.attachEvents();
        this.startAutoPlay();
    }

    render() {
        const html = this.snippets.map((snippet, index) => `
            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                <div class="code-snippet-card">
                    <div class="code-header">
                        <div class="code-title">
                            <i class="fas fa-code"></i>
                            <span>${snippet.title}</span>
                        </div>
                        <div class="code-language">
                            <span class="language-badge ${snippet.language}">${snippet.language}</span>
                            <button class="copy-code-btn" data-index="${index}">
                                <i class="far fa-copy"></i>
                            </button>
                        </div>
                    </div>
                    <div class="code-description">
                        <p>${snippet.description}</p>
                    </div>
                    <div class="code-block">
                        <pre><code class="language-${snippet.language}">${this.escapeHtml(snippet.code)}</code></pre>
                    </div>
                </div>
            </div>
        `).join('');
        
        this.container.innerHTML = html;
        
        // Initialize syntax highlighting if Prism is available
        if (window.Prism) {
            Prism.highlightAll();
        }
    }

    attachEvents() {
        // Copy button functionality
        document.querySelectorAll('.copy-code-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.currentTarget.dataset.index;
                this.copyToClipboard(this.snippets[index].code);
                
                // Show feedback
                const icon = e.currentTarget.querySelector('i');
                icon.className = 'fas fa-check';
                setTimeout(() => {
                    icon.className = 'far fa-copy';
                }, 2000);
            });
        });
        
        // Carousel controls
        const prevBtn = document.querySelector('[data-bs-slide="prev"]');
        const nextBtn = document.querySelector('[data-bs-slide="next"]');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.navigate(-1));
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.navigate(1));
        }
        
        // Pause autoplay on hover
        const carousel = document.getElementById('codeCarousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
            carousel.addEventListener('mouseleave', () => this.startAutoPlay());
        }
    }

    navigate(direction) {
        const items = document.querySelectorAll('.carousel-item');
        const total = items.length;
        
        // Remove active class from current
        items[this.currentIndex].classList.remove('active');
        
        // Update index
        this.currentIndex = (this.currentIndex + direction + total) % total;
        
        // Add active class to new
        items[this.currentIndex].classList.add('active');
    }

    startAutoPlay() {
        this.stopAutoPlay();
        this.autoPlayInterval = setInterval(() => {
            this.navigate(1);
        }, 8000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text).catch(err => {
            console.error('Failed to copy:', err);
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Export for use in main.js
window.CodeCarousel = CodeCarousel;