import { createSlice } from "@reduxjs/toolkit";

const mocktasks = [
  {
    id: "1",
    title: "Context API Bug Fix",
    desc: "Fix the state delay issue in app component.",
    date: "2026-05-30",
    status: "todo",
  },
  {
    id: "2",
    title: "Redux Toolkit Setup",
    desc: "Create store, slices and connect hooks.",
    date: "2026-06-02",
    status: "progress",
  },
  {
    id: "3",
    title: "MUI Dashboard Draft",
    desc: "Create a clean single-file layout.",
    date: "2026-05-25",
    status: "done",
  },
];

const tasksSlice = createSlice({
    name: "tasks",
    initialState: mocktasks,
    reducers: {
        addTask: (state, action) => {
            if(!action.payload) return;
            state.push(action.payload);
        },
        deleteTask: (state, action) => {
            return state.filter(item => item.id !== action.payload);
        },
        updateTask: (state, action) => {
            const task = state.find(item => item.id === action.payload.id);
            if(task) {
                task.id = action.payload.id;
                task.title = action.payload.title;
                task.desc = action.payload.desc;
                task.date = action.payload.date;
                task.status = action.payload.status;
            }
        }
    }
});

export const { addTask, updateTask, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;
