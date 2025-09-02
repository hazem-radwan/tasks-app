import React, { useState } from "react";
import { useAddItem } from "../hooks/useItems";
import type { CreateItemDTO, ItemStatus } from "../types/item";
import { ItemStatus as StatusEnum } from "../types/item";

const AddItemForm: React.FC = () => {
  const { mutate: addItem, isError, error, isPending } = useAddItem();

  const [form, setForm] = useState<CreateItemDTO>({
    title: "",
    description: "",
    status: StatusEnum.ACTIVE,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "status" ? (value as ItemStatus) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addItem(form, {
      onSuccess: () => {
        // Reset form after success
        setForm({
          title: "",
          description: "",
          status: StatusEnum.ACTIVE,
        });
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-xl p-6 mb-5 max-w-xl w-full mx-auto"
    >
      <h2 className="text-lg font-semibold mb-4">Add New Item</h2>

      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
          rows={3}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Status</label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {Object.values(StatusEnum).map((status) => (
            <option key={status} value={status}>
              {status.replace("-", " ")}
            </option>
          ))}
        </select>
      </div>

      {isError && (
        <p className="text-red-500 text-sm mb-2">{error?.message || "Failed to add item"}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Adding..." : "Add Item"}
      </button>
    </form>
  );
};

export default AddItemForm;
