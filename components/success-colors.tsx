// This file demonstrates the vibrant color system used throughout the app
export const ColorPalette = () => {
  return (
    <div className="p-8 space-y-6">
      <div className="space-y-2">
        <h3 className="text-primary font-bold">Primary (Indigo)</h3>
        <div className="h-12 bg-primary rounded-lg"></div>
      </div>
      <div className="space-y-2">
        <h3 className="text-secondary font-bold">Secondary (Violet)</h3>
        <div className="h-12 bg-secondary rounded-lg"></div>
      </div>
      <div className="space-y-2">
        <h3 className="text-accent font-bold">Accent (Pink)</h3>
        <div className="h-12 bg-accent rounded-lg"></div>
      </div>
      <div className="space-y-2">
        <h3 className="font-bold" style={{ color: "var(--success)" }}>
          Success (Green)
        </h3>
        <div className="h-12 rounded-lg" style={{ backgroundColor: "var(--success)" }}></div>
      </div>
      <div className="space-y-2">
        <h3 className="font-bold" style={{ color: "var(--warning)" }}>
          Warning (Orange)
        </h3>
        <div className="h-12 rounded-lg" style={{ backgroundColor: "var(--warning)" }}></div>
      </div>
    </div>
  )
}
