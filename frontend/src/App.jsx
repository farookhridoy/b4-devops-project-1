import {useEffect, useState} from "react";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export default function App() {
    const [items, setItems] = useState([]);
    const [title, setTitle] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function load() {
        const res = await fetch(`${API}/items`);
        const data = await res.json();
        setItems(data);
    }

    useEffect(() => {
        load();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            const method = editingId ? "PUT" : "POST";
            const url = editingId ? `${API}/items/${editingId}` : `${API}/items`;
            const res = await fetch(url, {
                method,
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({title})
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(body.message || "Request failed");
            }
            setTitle("");
            setEditingId(null);
            await load();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function toggleComplete(item) {
        await fetch(`${API}/items/${item._id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({completed: !item.completed})
        });
        load();
    }

    function startEdit(item) {
        setEditingId(item._id);
        setTitle(item.title);
    }

    async function remove(id) {
        await fetch(`${API}/items/${id}`, {method: "DELETE"});
        load();
    }

    return (
        <div
            style={{
                minHeight: "10vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                // background: "#f5f5f5",
                padding: "20px"
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: "600px",
                    background: "#fff",
                    padding: "20px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }}
            >
                <h1 style={{textAlign: "center", marginBottom: "20px"}}>Todo Applications</h1>

                <form
                    onSubmit={handleSubmit}
                    style={{display: "flex", gap: "8px", marginBottom: "10px"}}
                >
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Item title"
                        required
                        style={{
                            flex: 1,
                            padding: "10px",
                            border: "1px solid #ccc",
                            borderRadius: "6px"
                        }}
                    />
                    <button
                        disabled={loading}
                        style={{
                            padding: "10px 16px",
                            border: "none",
                            borderRadius: "6px",
                            background: "#007bff",
                            color: "#fff",
                            cursor: "pointer"
                        }}
                    >
                        {editingId ? "Update" : "Add"}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingId(null);
                                setTitle("");
                            }}
                            style={{
                                padding: "10px 16px",
                                border: "none",
                                borderRadius: "6px",
                                background: "#6c757d",
                                color: "#fff",
                                cursor: "pointer"
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>

                {error && <p style={{color: "red", textAlign: "center"}}>{error}</p>}

                <ul style={{listStyle: "none", padding: 0, margin: 0}}>
                    {items.map((item) => (
                        <li
                            key={item._id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "10px 0",
                                borderBottom: "1px solid #eee"
                            }}
                        >


                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => toggleComplete(item)}
                            />
                            <span
                                style={{
                                    flex: 1,
                                    textDecoration: item.completed ? "line-through" : "none"
                                }}
                            >
              {item.title}
            </span>
                            <button
                                onClick={() => startEdit(item)}
                                style={{
                                    padding: "6px 10px",
                                    border: "none",
                                    borderRadius: "4px",
                                    background: "#ffc107",
                                    cursor: "pointer"
                                }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => remove(item._id)}
                                style={{
                                    padding: "6px 10px",
                                    border: "none",
                                    borderRadius: "4px",
                                    background: "#dc3545",
                                    color: "#fff",
                                    cursor: "pointer"
                                }}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );

}
