export enum ItemStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  ARCHIVED = "archived",
}

export interface Item {
  id: number;
  title: string;
  description: string;
  status: ItemStatus;
}

export type CreateItemDTO = Omit<Item, "id">;
