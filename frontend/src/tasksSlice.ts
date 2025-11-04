import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import api from "./api";
import { Task } from "./types";

interface TasksState {
  items: Task[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  loading: boolean;
  sortBy: string;
  order: string;
  error?: string;
}

const initialState: TasksState = {
  items: [],
  page: 1,
  perPage: 3,
  total: 0,
  totalPages: 0,
  loading: false,
  sortBy: "createdAt",
  order: "asc"
};

export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async ({ page, sortBy, order }: { page?: number; sortBy?: string; order?: string } = {}) => {
    const res = await api.get("/tasks", { params: { page, sort_by: sortBy, order } });
    return res.data;
  }
);

export const createTask = createAsyncThunk("tasks/create", async (payload: { username: string; email: string; text: string }) => {
  const res = await api.post("/tasks", payload);
  return res.data;
});

export const editTask = createAsyncThunk("tasks/edit", async ({ id, text, done }: { id: number; text?: string; done?: boolean }) => {
  const res = await api.put(`/tasks/${id}`, { text, done });
  return res.data;
});

const slice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setSort(state, action: PayloadAction<{ sortBy: string; order: string }>) {
      state.sortBy = action.payload.sortBy;
      state.order = action.payload.order;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (s) => { s.loading = true; s.error = undefined; })
      .addCase(fetchTasks.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload.items;
        s.page = a.payload.page;
        s.perPage = a.payload.perPage;
        s.total = a.payload.total;
        s.totalPages = a.payload.totalPages;
      })
      .addCase(fetchTasks.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(createTask.fulfilled, (s, a) => {
      })
      .addCase(editTask.fulfilled, (s, a) => {
        const idx = s.items.findIndex(t => t.id === a.payload.id);
        if (idx >= 0) s.items[idx] = a.payload;
      });
  }
});

export const { setSort, setPage } = slice.actions;
export default slice.reducer;
