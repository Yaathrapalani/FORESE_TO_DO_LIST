import mongoose from "mongoose";
import Task from "../models/Task.js";

const allowedPriorities = ["Low", "Medium", "High"];

function isValidTaskId(id) {
  return mongoose.isValidObjectId(id);
}

export async function getTasks(request, response, next) {
  try {
    const page = Math.max(Number.parseInt(request.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(Number.parseInt(request.query.limit, 10) || 20, 1), 50);
    const search = request.query.search?.trim();
    const status = request.query.status;
    const filter = {};

    if (status === "active") filter.completed = false;
    if (status === "completed") filter.completed = true;
    if (search) filter.$text = { $search: search };

    const [tasks, total, allTasks, completed, highPriority] = await Promise.all([
      Task.find(filter)
        .sort(search ? { score: { $meta: "textScore" } } : { completed: 1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Task.countDocuments(filter),
      Task.countDocuments(),
      Task.countDocuments({ completed: true }),
      Task.countDocuments({ completed: false, priority: "High" })
    ]);

    response.status(200).json({
      tasks,
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      stats: {
        total: allTasks,
        completed,
        remaining: allTasks - completed,
        highPriority
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function getTask(request, response, next) {
  try {
    if (!isValidTaskId(request.params.id)) {
      return response.status(400).json({ message: "Invalid task ID" });
    }

    const task = await Task.findById(request.params.id).lean();

    if (!task) {
      return response.status(404).json({ message: "Task not found" });
    }

    response.status(200).json(task);
  } catch (error) {
    next(error);
  }
}

export async function createTask(request, response, next) {
  try {
    const { title, description = "", priority = "Medium", dueDate = null } = request.body;

    if (typeof title !== "string" || !title.trim()) {
      return response.status(400).json({ message: "A task title is required" });
    }

    if (!allowedPriorities.includes(priority)) {
      return response.status(400).json({ message: "Priority must be Low, Medium or High" });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      priority,
      dueDate: dueDate || null
    });

    response.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

export async function updateTask(request, response, next) {
  try {
    if (!isValidTaskId(request.params.id)) {
      return response.status(400).json({ message: "Invalid task ID" });
    }

    const allowedFields = ["title", "description", "priority", "dueDate", "completed"];
    const updates = Object.fromEntries(
      Object.entries(request.body).filter(([field]) => allowedFields.includes(field))
    );

    if (Object.keys(updates).length === 0) {
      return response.status(400).json({ message: "No valid fields were provided" });
    }

    if (Object.hasOwn(updates, "title")) {
      if (typeof updates.title !== "string" || !updates.title.trim()) {
        return response.status(400).json({ message: "A task title is required" });
      }
      updates.title = updates.title.trim();
    }

    if (Object.hasOwn(updates, "priority") && !allowedPriorities.includes(updates.priority)) {
      return response.status(400).json({ message: "Invalid priority" });
    }

    const task = await Task.findByIdAndUpdate(request.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!task) {
      return response.status(404).json({ message: "Task not found" });
    }

    response.status(200).json(task);
  } catch (error) {
    next(error);
  }
}

export async function toggleTask(request, response, next) {
  try {
    if (!isValidTaskId(request.params.id)) {
      return response.status(400).json({ message: "Invalid task ID" });
    }

    const task = await Task.findById(request.params.id);

    if (!task) {
      return response.status(404).json({ message: "Task not found" });
    }

    task.completed = !task.completed;
    await task.save();

    response.status(200).json(task);
  } catch (error) {
    next(error);
  }
}

export async function deleteTask(request, response, next) {
  try {
    if (!isValidTaskId(request.params.id)) {
      return response.status(400).json({ message: "Invalid task ID" });
    }

    const task = await Task.findByIdAndDelete(request.params.id);

    if (!task) {
      return response.status(404).json({ message: "Task not found" });
    }

    response.status(200).json({ message: "Task deleted" });
  } catch (error) {
    next(error);
  }
}
