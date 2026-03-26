import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { NewClothingItem } from "@/lib/types"
import { useState, type FormEvent } from "react"

type AddItemDialogButtonProps = {
  onAddItem: (item: NewClothingItem) => void
}

export function AddItemDialogButton({ onAddItem }: AddItemDialogButtonProps) {
  const [open, setOpen] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get("name") ?? "").trim()
    const brand = String(formData.get("brand") ?? "").trim()
    const type = String(formData.get("type") ?? "").trim()

    if (!name || !brand || !type) return

    onAddItem({ name, brand, type })
    form.reset()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Add Clothing Item</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Add Clothing Item</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue="my favorite tee" />
            </Field>
            <Field>
              <Label htmlFor="brand-1">Brand</Label>
              <Input
                id="brand-1"
                name="brand"
                defaultValue="my favorite brand"
              />
            </Field>
            <Field>
              <Label htmlFor="type-1">Type</Label>
              <Input id="type-1" name="type" defaultValue="shirt" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Add Item</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
