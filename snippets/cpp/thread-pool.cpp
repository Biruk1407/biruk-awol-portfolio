// thread-pool.cpp placeholder
/**
 * THREAD POOL IMPLEMENTATION
 * Reusable thread pool for concurrent task processing
 * Modern C++ with RAII and move semantics
 */

#include <iostream>
#include <vector>
#include <queue>
#include <thread>
#include <mutex>
#include <condition_variable>
#include <future>
#include <functional>
#include <chrono>

class ThreadPool {
private:
    std::vector<std::thread> workers;
    std::queue<std::function<void()>> tasks;
    
    std::mutex queueMutex;
    std::condition_variable condition;
    bool stop;

public:
    // Constructor - create worker threads
    ThreadPool(size_t numThreads) : stop(false) {
        for (size_t i = 0; i < numThreads; ++i) {
            workers.emplace_back([this] {
                while (true) {
                    std::function<void()> task;
                    
                    // Critical section - get task from queue
                    {
                        std::unique_lock<std::mutex> lock(this->queueMutex);
                        
                        // Wait until stop or tasks available
                        this->condition.wait(lock, [this] {
                            return this->stop || !this->tasks.empty();
                        });
                        
                        // Exit if stopping and no tasks left
                        if (this->stop && this->tasks.empty()) {
                            return;
                        }
                        
                        // Get next task
                        task = std::move(this->tasks.front());
                        this->tasks.pop();
                    }
                    
                    // Execute task outside critical section
                    task();
                }
            });
        }
    }

    // Enqueue a task for execution
    template<class F, class... Args>
    auto enqueue(F&& f, Args&&... args) 
        -> std::future<typename std::result_of<F(Args...)>::type> {
        
        using return_type = typename std::result_of<F(Args...)>::type;
        
        // Create packaged task
        auto task = std::make_shared<std::packaged_task<return_type()>>(
            std::bind(std::forward<F>(f), std::forward<Args>(args)...)
        );
        
        // Get future for result
        std::future<return_type> result = task->get_future();
        
        // Add to queue
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            
            if (stop) {
                throw std::runtime_error("enqueue on stopped ThreadPool");
            }
            
            tasks.emplace([task]() { (*task)(); });
        }
        
        // Notify one waiting thread
        condition.notify_one();
        return result;
    }

    // Destructor - cleanup threads
    ~ThreadPool() {
        {
            std::unique_lock<std::mutex> lock(queueMutex);
            stop = true;
        }
        
        // Notify all threads
        condition.notify_all();
        
        // Join all threads
        for (std::thread& worker : workers) {
            if (worker.joinable()) {
                worker.join();
            }
        }
    }

    // Get number of worker threads
    size_t workerCount() const {
        return workers.size();
    }

    // Get number of pending tasks
    size_t pendingTasks() {
        std::unique_lock<std::mutex> lock(queueMutex);
        return tasks.size();
    }
};

// Example usage
int main() {
    // Create thread pool with 4 workers
    ThreadPool pool(4);
    
    // Enqueue some tasks
    auto result1 = pool.enqueue([](int a, int b) {
        std::this_thread::sleep_for(std::chrono::milliseconds(500));
        return a + b;
    }, 10, 20);
    
    auto result2 = pool.enqueue([](const std::string& msg) {
        std::this_thread::sleep_for(std::chrono::milliseconds(300));
        return "Processed: " + msg;
    }, "Hello World");
    
    // Get results
    std::cout << "Result 1: " << result1.get() << std::endl;
    std::cout << "Result 2: " << result2.get() << std::endl;
    
    // Process multiple tasks in parallel
    std::vector<std::future<int>> results;
    for (int i = 0; i < 10; ++i) {
        results.emplace_back(
            pool.enqueue([i] {
                std::this_thread::sleep_for(std::chrono::milliseconds(100));
                return i * i;
            })
        );
    }
    
    // Collect results
    std::cout << "Parallel results: ";
    for (auto& result : results) {
        std::cout << result.get() << " ";
    }
    std::cout << std::endl;
    
    std::cout << "Worker threads: " << pool.workerCount() << std::endl;
    std::cout << "Pending tasks: " << pool.pendingTasks() << std::endl;
    
    return 0;
}