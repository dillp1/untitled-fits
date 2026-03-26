export type ClothingItem = {
  id: string
  src: string
  name: string
  brand: string
  type: string
}

export type NewClothingItem = Omit<ClothingItem, "id" | "src">
