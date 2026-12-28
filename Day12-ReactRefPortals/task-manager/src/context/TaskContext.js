import { createContext, useContext } from 'react';

// Step 1: Create the context
const TaskContext = createContext();

// Step 2: Custom hook for easier usage
export const useTaskContext = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTaskContext must be used within the TaskProvider');
    }
    return context;
}

// Step 3: Provider component
export const TaskProvider = ({children}) => {
    const value = {

    };

    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
};

export default TaskProvider;
