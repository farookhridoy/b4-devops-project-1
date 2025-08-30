import { Router } from "express";
import Item from "../models/Item.js";

const router = Router();

// CREATE
router.post("/", async (req, res) => {
    try {
        const { title, completed } = req.body;
        const item = await Item.create({ title, completed });
        res.status(201).json(item);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// READ all
router.get("/", async (_req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// READ one
router.get("/:id", async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);
        if (!item) return res.status(404).json({ message: "Not found" });
        res.json(item);
    } catch {
        res.status(400).json({ message: "Invalid ID" });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!item) return res.status(404).json({ message: "Not found" });
        res.json(item);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const item = await Item.findByIdAndDelete(req.params.id);
        if (!item) return res.status(404).json({ message: "Not found" });
        res.json({ ok: true });
    } catch {
        res.status(400).json({ message: "Invalid ID" });
    }
});

export default router;
