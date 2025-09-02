import axios from "axios";
import type { Item, CreateItemDTO } from "../types/item";

const API_URL = "http://localhost:4000/api/tasks";

export const fetchItems = async (): Promise<Item[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const createItem = async (dto: CreateItemDTO): Promise<Item> => {
  const res = await axios.post(API_URL, dto);
  return res.data;
};
