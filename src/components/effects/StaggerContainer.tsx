import { cn } from "@/lib/utils"

interface StaggerContainerProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  baseDelay?: number
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 80,
  baseDelay = 0,
}: StaggerContainerProps) {
  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div
              key={i}
              className="animate-slide-up"
              style={{ animationDelay: `${baseDelay + i * staggerDelay}ms`, animationFillMode: "both" }}
            >
              {child}
            </div>
          ))
        : children}
    </div>
  )
}
