// state-manager.js placeholder
/**
 * SIMPLE STATE MANAGER
 * Redux-like state management implementation
 */

class StateManager {
    constructor(initialState = {}, reducers = {}) {
        this.state = initialState;
        this.reducers = reducers;
        this.listeners = [];
        this.middlewares = [];
    }

    // Get current state
    getState() {
        return this.state;
    }

    // Dispatch an action
    dispatch(action) {
        // Apply middlewares
        const middlewareAPI = {
            getState: this.getState.bind(this),
            dispatch: this.dispatch.bind(this)
        };

        const chain = this.middlewares.map(middleware => 
            middleware(middlewareAPI)
        );

        const composedMiddleware = chain.reduce((a, b) => 
            next => a(b(next))
        );

        // Create base dispatch
        const baseDispatch = (action) => {
            if (!action || !action.type) {
                throw new Error('Action must have a type');
            }

            const reducer = this.reducers[action.type];
            if (reducer) {
                const newState = reducer(this.state, action);
                if (newState !== this.state) {
                    this.state = newState;
                    this.notifyListeners();
                }
            }

            return action;
        };

        // Apply middleware chain
        if (chain.length) {
            return composedMiddleware(baseDispatch)(action);
        }

        return baseDispatch(action);
    }

    // Subscribe to state changes
    subscribe(listener) {
        this.listeners.push(listener);
        
        // Return unsubscribe function
        return () => {
            const index = this.listeners.indexOf(listener);
            if (index > -1) {
                this.listeners.splice(index, 1);
            }
        };
    }

    // Notify all listeners of state change
    notifyListeners() {
        this.listeners.forEach(listener => listener(this.state));
    }

    // Add middleware
    use(middleware) {
        this.middlewares.push(middleware);
    }

    // Create action creator
    createAction(type, payloadCreator = (payload) => payload) {
        return (payload) => ({
            type,
            payload: payloadCreator(payload)
        });
    }

    // Combine multiple reducers
    static combineReducers(reducers) {
        return (state = {}, action) => {
            const newState = {};
            let hasChanged = false;

            Object.keys(reducers).forEach(key => {
                const reducer = reducers[key];
                const previousStateForKey = state[key];
                const nextStateForKey = reducer(previousStateForKey, action);

                newState[key] = nextStateForKey;
                hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
            });

            return hasChanged ? newState : state;
        };
    }
}

// Middleware examples
const loggerMiddleware = store => next => action => {
    console.log('Dispatching:', action);
    console.log('Current state:', store.getState());
    
    const result = next(action);
    
    console.log('Next state:', store.getState());
    return result;
};

const thunkMiddleware = store => next => action => {
    if (typeof action === 'function') {
        return action(store.dispatch, store.getState);
    }
    return next(action);
};

// Example usage
const initialState = {
    counter: 0,
    user: null
};

const reducers = {
    INCREMENT: (state, action) => ({
        ...state,
        counter: state.counter + (action.payload || 1)
    }),
    DECREMENT: (state, action) => ({
        ...state,
        counter: state.counter - (action.payload || 1)
    }),
    SET_USER: (state, action) => ({
        ...state,
        user: action.payload
    }),
    RESET: (state) => ({
        ...state,
        counter: 0,
        user: null
    })
};

// Create store
const store = new StateManager(initialState, reducers);

// Add middleware
store.use(loggerMiddleware);
store.use(thunkMiddleware);

// Create action creators
const increment = store.createAction('INCREMENT');
const decrement = store.createAction('DECREMENT');
const setUser = store.createAction('SET_USER');

// Subscribe to changes
const unsubscribe = store.subscribe((state) => {
    console.log('State updated:', state);
    document.getElementById('counter').textContent = state.counter;
});

// Dispatch actions
store.dispatch(increment());
store.dispatch(increment(5));
store.dispatch(decrement(2));
store.dispatch(setUser({ name: 'Biruk', id: 123 }));

// Thunk example (async action)
const fetchUser = (id) => async (dispatch, getState) => {
    dispatch({ type: 'FETCH_USER_START' });
    
    try {
        const response = await fetch(`/api/users/${id}`);
        const user = await response.json();
        dispatch(setUser(user));
        dispatch({ type: 'FETCH_USER_SUCCESS' });
    } catch (error) {
        dispatch({ type: 'FETCH_USER_ERROR', payload: error });
    }
};

// Unsubscribe when done
unsubscribe();