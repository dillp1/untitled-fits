import { Badge } from "@/components/ui/badge"
//import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardDescription,
  //CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function CardImage({
  src,
  title,
  desc,
}: {
  src: string
  title: string
  desc: string
}) {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video" />
      <img
        src={src}
        alt="Shirt"
        className="relative z-20 aspect-video w-full object-contain p-2"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">Featured</Badge>
        </CardAction>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{desc}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export function App() {
  return (
    <div className="flex flex-col gap-4">
      <p>Untitled Fits</p>
      <CardImage
        src={"../src/assets/shirt1.png"}
        title={"Green Tea Cotton-Blend T-Shirt"}
        desc={"AriZona x GOAT USA"}
      />
      <CardImage
        src={"../src/assets/shirt2.png"}
        title={"Short-Sleeve Button-Up Shirt"}
        desc={"American Eagle"}
      />
    </div>
  )
}

export default App
