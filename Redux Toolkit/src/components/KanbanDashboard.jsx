import React, { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Select from '@radix-ui/react-select';
import * as Switch from '@radix-ui/react-switch';
import { Plus, Trash2, Edit3, Calendar, CheckCircle2, Circle, Clock, Sun, Moon, Pencil, Satellite } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteTask, updateTask } from '../store/tasksSlice';
import { toggleTheme } from '../store/themeSlice';


const TASK_STATUS = ["todo", "progress", "done"];

export default function KanbanDashboard() {
    const darkMode = useSelector(state => state.theme.mode);


    // TO ACCESS METHODS
    const dispatch = useDispatch();

    // GETTING THE DEFAULT TASKS FROM THE REDUX
    const tasks = useSelector((state) => state.tasks)
    const mockTasks = tasks;

    const submitHandler = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const task = {
            id: Date.now(),
            title: formData.get("title"),
            desc: formData.get("description"),
            date: formData.get("date"),
            status: TASK_STATUS[Math.floor(Math.random() * 3)]
        };
        dispatch(addTask(task))
    }

    const deleteHandler = (id) => {
        dispatch(deleteTask(id));
    }

    const editHandler = (task) => {
        dispatch(updateTask(task))
    }


    return (
        <div className={`${darkMode === 'dark' ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'} h-screen transition-colors duration-200 p-6`}>

            <header className="max-w-7xl mx-auto flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight">Kanban Board</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your tasks with Redux Toolkit later</p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">{darkMode === 'dark' ? <Moon size={18} /> : <Sun size={18} />}</span>
                    <Switch.Root
                        checked={darkMode === 'dark' ? true: false}
                        onCheckedChange={(checked) => dispatch(toggleTheme(checked ? 'dark': 'light'))}
                        className="w-11 h-6 bg-slate-300 dark:bg-slate-700 rounded-full relative data-[state=checked]:bg-indigo-600 outline-none cursor-pointer"
                    >
                        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
                    </Switch.Root>
                </div>
            </header>

            <main className="max-w-7xl mx-auto space-y-8">
                <section className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                    <h2 className="text-lg font-bold mb-4">Create New Task</h2>
                    <form className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end" onSubmit={submitHandler}>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Task Title</label>
                            <input type="text" name='title' placeholder="e.g. Learn RTK Slices" className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-transparent outline-none focus:border-indigo-500" required />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Description</label>
                            <input type="text" name='description' placeholder="Short detail..." className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-transparent outline-none focus:border-indigo-500" />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Due Date</label>
                            <input type="date" name='date' className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-transparent outline-none focus:border-indigo-500" required />
                        </div>

                        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm py-2 px-4 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors">
                            <Plus size={18} /> Add Task
                        </button>
                    </form>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                        <div className="flex items-center gap-2 mb-4">
                            <Circle size={18} className="text-amber-500" />
                            <h3 className="font-bold text-sm uppercase tracking-wider">To Do</h3>
                            <span className="ml-auto bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded text-xs font-bold">
                                {mockTasks.filter(t => t.status === 'todo').length}
                            </span>
                        </div>
                        <div className="space-y-3">
                            {mockTasks.filter(t => t.status === 'todo').map(task => <TaskCard deleteMethod={deleteHandler} editMethod={editHandler} key={task.id} task={task} />)}
                        </div>
                    </div>

                    <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                        <div className="flex items-center gap-2 mb-4">
                            <Clock size={18} className="text-indigo-500" />
                            <h3 className="font-bold text-sm uppercase tracking-wider">In Progress</h3>
                            <span className="ml-auto bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded text-xs font-bold">
                                {mockTasks.filter(t => t.status === 'progress').length}
                            </span>
                        </div>
                        <div className="space-y-3">
                            {mockTasks.filter(t => t.status === 'progress').map(task => <TaskCard deleteMethod={deleteHandler} editMethod={editHandler} key={task.id} task={task} />)}
                        </div>
                    </div>

                    <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                        <div className="flex items-center gap-2 mb-4">
                            <CheckCircle2 size={18} className="text-emerald-500" />
                            <h3 className="font-bold text-sm uppercase tracking-wider">Done</h3>
                            <span className="ml-auto bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded text-xs font-bold">
                                {mockTasks.filter(t => t.status === 'done').length}
                            </span>
                        </div>
                        <div className="space-y-3">
                            {mockTasks.filter(t => t.status === 'done').map(task => <TaskCard deleteMethod={deleteHandler} editMethod={editHandler} key={task.id} task={task} />)}
                        </div>
                    </div>

                </section>
            </main>
        </div>
    );
}

function TaskCard({ task, deleteMethod, editMethod }) {

    const [toggleEdit, setToggleEdit] = useState(false);

    const editSubmitHandler = (e, task) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newTask = {
            id: task.id,
            title: formData.get("title"),
            desc: formData.get("description"),
            date: formData.get("date"),
            status: task.status
        };
        editMethod(newTask);
        setToggleEdit(!toggleEdit);
    }

    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm space-y-3 group hover:border-indigo-500 transition-colors">
            <div>
                <h4 className="font-bold text-base">{task.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{task.desc}</p>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                <Calendar size={14} />
                <span>{task.date}</span>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 dark:border-slate-700/50 pt-2.5">
                {/* Edit Button Placeholder */}
                <button onClick={() => setToggleEdit(!toggleEdit)} className="p-1.5 text-slate-400 hover:text-indigo-500 rounded transition-colors" title="Edit Task">
                    <Edit3 size={15} />
                </button>
                {/* Delete Button Placeholder */}
                <button onClick={() => deleteMethod(task.id)} className="p-1.5 text-slate-400 hover:text-red-500 rounded transition-colors" title="Delete Task">
                    <Trash2 size={15} />
                </button>
            </div>

            {
                toggleEdit && 
                <form onSubmit={(e) => editSubmitHandler(e, task)}>
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Task Title</label>
                        <input type="text" defaultValue={task.title} name='title' placeholder="e.g. Learn RTK Slices" className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-transparent outline-none focus:border-indigo-500" required />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Description</label>
                        <input type="text" defaultValue={task.desc} name='description' placeholder="Short detail..." className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-transparent outline-none focus:border-indigo-500" />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Due Date</label>
                        <input type="date" defaultValue={task.date} name='date' className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-transparent outline-none focus:border-indigo-500" required />
                    </div>

                    <button type="submit" className="w-full mt-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm py-2 px-4 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors">
                        <Pencil size={18} /> Update Task
                    </button>
                </form>
            }
        </div>
    );
}