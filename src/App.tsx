import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  //CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { ClothingItem, NewClothingItem } from "@/lib/types"
import { AddItemDialogButton } from "./components/AddItemDialogButton"
import { useState } from "react"

const initialItems: ClothingItem[] = [
  {
    id: "1",
    src: "../src/assets/shirt1.png",
    name: "Green Tea Cotton-Blend T-Shirt",
    brand: "AriZona x GOAT USA",
    type: "shirt",
  },
  {
    id: "2",
    src: "../src/assets/shirt2.png",
    name: "Short-Sleeve Button-Up Shirt",
    brand: "American Eagle",
    type: "shirt",
  },
  {
    id: "3",
    src: "../src/assets/shirt3.png",
    name: "Boxy Heavyweight Washed Cotton Crew T-Shirt",
    brand: "Hollister",
    type: "shirt",
  },
]

export function CardImage({ item }: { item: ClothingItem }) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video" />
      <img
        src={item.src}
        alt="Shirt"
        className="relative z-20 aspect-video w-full object-contain p-2"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">Featured</Badge>
        </CardAction>
        <CardTitle>{item.name}</CardTitle>
        <CardDescription>{item.brand}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export function App() {
  const [items, setItems] = useState<ClothingItem[]>(initialItems)

  const handleAddItem = (item: NewClothingItem) => {
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), ...item, src: "../src/assets/shirt1.png" },
    ])
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-center bg-zinc-800 p-4">
        <p className="font-bold">untitled_fits</p>
      </div>
      <div className="flex flex-col items-center gap-4">
        <AddItemDialogButton onAddItem={handleAddItem} />
        {items.map((item) => (
          <CardImage key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}

export default App
