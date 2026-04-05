"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { Moon } from "lucide-react"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  thumbIcon,
  checked,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
  thumbIcon?: React.ReactNode
}) {
  const isChecked = Boolean(checked)

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-6 data-[size=default]:w-16 data-[size=sm]:h-3.5 data-[size=sm]:w-6 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        isChecked ? "border-black bg-black/20 border" : "border-white bg-white/20 border",
        className
      )}
      checked={checked}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none flex items-center justify-center rounded-full ring-0 transition-transform group-data-[size=default]/switch:h-8 group-data-[size=default]/switch:w-8 group-data-[size=sm]/switch:size-4 group-data-[size=default]/switch:data-checked:translate-x-8 group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-4px)] group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0",
          isChecked ? "bg-white text-black" : "bg-white text-zinc-900"
        )}
      >
        {thumbIcon ?? <Moon className="size-4" />}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }
