import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { TrashIcon } from '../../constants';

interface Task {
    id: number;
    text: string;
    completed: boolean;
}

export const TodoView: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>(() => {
        try {
            const savedTasks = localStorage.getItem('todo_tasks');
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch (error) {
            console.error("Error reading tasks from localStorage", error);
            return [];
        }
    });
    const [newTask, setNewTask] = useState('');

    useEffect(() => {
        try {
            localStorage.setItem('todo_tasks', JSON.stringify(tasks));
        } catch (error) {
            console.error("Error saving tasks to localStorage", error);
        }
    }, [tasks]);

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        const task: Task = {
            id: Date.now(),
            text: newTask,
            completed: false,
        };
        setTasks([task, ...tasks]);
        setNewTask('');
    };

    const toggleTaskCompletion = (id: number) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleDeleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <Card>
            <CardHeader>
                <h2 className="text-2xl font-bold text-brand-dark">قائمة المهام</h2>
                <p className="text-brand-text-light mt-1">نظّم مهامك الدراسية وزد من إنتاجيتك.</p>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleAddTask} className="flex gap-2 mb-6">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        placeholder="أضف مهمة جديدة..."
                        className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                    />
                    <button type="submit" className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-secondary transition-colors shrink-0">
                        إضافة
                    </button>
                </form>

                <div className="space-y-3">
                    {tasks.length > 0 ? (
                        tasks.map(task => (
                            <div key={task.id} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group">
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTaskCompletion(task.id)}
                                    className="w-5 h-5 text-brand-secondary rounded border-gray-300 focus:ring-brand-secondary ml-3 shrink-0"
                                />
                                <span className={`flex-grow text-brand-text ${task.completed ? 'line-through text-gray-500' : ''}`}>
                                    {task.text}
                                </span>
                                <button
                                    onClick={() => handleDeleteTask(task.id)}
                                    className="text-gray-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mr-3"
                                    aria-label="حذف المهمة"
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-brand-text-light py-8">قائمة مهامك فارغة. ابدأ بإضافة مهمة جديدة!</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};
