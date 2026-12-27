import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const swatches = [
  { hex: "#8B6CF6", locked: true },
  { hex: "#FF826E", locked: false },
  { hex: "#FFD36E", locked: false },
  { hex: "#72D6B2", locked: false },
  { hex: "#C7B7FF", locked: false },
]

export default function Home() {
  return (
    <Tabs defaultValue="colors" className="min-h-dvh w-full flex-col gap-8 p-12">
      <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex items-center gap-6">
          <h1 className="font-display text-2xl font-medium">chromelle</h1>
          {/* Dynamic project name will go here */}
          <p className="text-sm text-muted-foreground">Untitled design</p>
          <Badge variant="secondary">Draft</Badge>
        </div>

        {/* Toolbar */}
        <TabsList>
          <TabsTrigger value="colors">Colors</TabsTrigger>
          <TabsTrigger value="type">Type</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
        </TabsList>

        <Button className="justify-self-end">Save system</Button>
      </header>

      <main>
        <TabsContent value="colors" className="flex flex-col gap-8">
          {/* Swatches */}
          <div className="flex flex-wrap gap-4">
            {swatches.map(({ hex, locked }) => (
              <div
                key={hex}
                className={`flex w-38 flex-col gap-2 rounded-2xl border bg-card p-3 ${
                  locked ? "border-primary" : "border-border"
                }`}
              >
                <div className="h-24 w-full rounded-lg" style={{ backgroundColor: hex }} />
                <h3 className="text-sm font-semibold">{hex}</h3>
                <p className="text-xs text-muted-foreground">
                  {locked ? "Locked" : "Lock"} · Copy
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[1fr_18rem] items-start gap-8">
            <section aria-label="Design preview" className="rounded-3xl border bg-card p-2">
              <div className="flex flex-col gap-4 rounded-2xl bg-background p-12">
                <h2 className="font-display text-5xl font-bold">
                  Design with color that reads well.
                </h2>
                <p className="text-muted-foreground">
                  This preview updates as you edit swatches and type.
                </p>
                <div className="flex gap-3">
                  <Button size="lg">Get started</Button>
                  <Button size="lg" variant="secondary">See tokens</Button>
                </div>

                <div className="mt-4 flex flex-wrap items-start gap-8">
                  <div className="w-72 rounded-2xl border bg-card p-6">
                    <h3 className="font-display text-2xl font-medium">Card heading</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Preview how your palette and type behave.
                    </p>
                  </div>
                  <div className="flex w-60 flex-col items-start gap-3">
                    <Input aria-label="Project name" placeholder="Untitled design" />
                    <Badge>AA pass</Badge>
                  </div>
                </div>
              </div>
            </section>

            <aside className="flex flex-col gap-4 rounded-2xl border bg-card p-6">
              <h2 className="font-display text-2xl font-medium">Primary color</h2>
              <FieldGroup>
                {[
                  { id: "hex", label: "HEX", value: "#8B6CF6" },
                  { id: "rgb", label: "RGB", value: "139, 108, 246" },
                  { id: "hsl", label: "HSL", value: "254, 88%, 69%" },
                ].map(({ id, label, value }) => (
                  <Field key={id}>
                    <FieldLabel htmlFor={id}>{label}</FieldLabel>
                    <Input id={id} defaultValue={value} />
                  </Field>
                ))}
              </FieldGroup>
            </aside>
          </div>
        </TabsContent>
        <TabsContent value="type">Configure your typography settings here.</TabsContent>
        <TabsContent value="components">Browse and customize your components here.</TabsContent>
      </main>
    </Tabs>
  )
}