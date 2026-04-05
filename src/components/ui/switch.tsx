"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"
import { Moon, Sun } from "lucide-react"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  checkedIcon,
  uncheckedIcon,
  checked,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
  checkedIcon?: React.ReactNode
  uncheckedIcon?: React.ReactNode
}) {
  const isChecked = Boolean(checked)
  const thumbTranslateX = size === "sm" ? "0.5rem" : "2rem"

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full outline-none transition-[background-color,border-color,box-shadow] duration-500 ease-out after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-6 data-[size=default]:w-16 data-[size=sm]:h-3.5 data-[size=sm]:w-6 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        isChecked ? "border-black bg-black/20 border" : "border-white bg-white/20 border",
        className
      )}
      checked={checked}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none relative flex items-center justify-center rounded-full ring-0 shadow-sm transition-[transform,background-color,color,box-shadow] duration-850 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-data-[size=default]/switch:h-8 group-data-[size=default]/switch:w-8 group-data-[size=sm]/switch:size-4 data-[state=checked]:shadow-[0_6px_18px_rgba(0,0,0,0.12)] data-[state=unchecked]:shadow-[0_4px_14px_rgba(0,0,0,0.10)]",
          isChecked ? "bg-white text-black" : "bg-white text-zinc-900"
        )}
        style={{
          transform: `translate3d(${isChecked ? thumbTranslateX : "0rem"}, 0, 0)`,
        }}
      >
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out",
            isChecked
              ? "scale-100 rotate-0 opacity-100"
              : "scale-60 -rotate-90 opacity-0"
          )}
        >
          {checkedIcon ?? <Sun className="size-4" />}
        </span>
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out",
            isChecked
              ? "scale-60 rotate-90 opacity-0"
              : "scale-100 rotate-0 opacity-100"
          )}
        >
          {uncheckedIcon ?? <Moon className="size-4" />}
        </span>
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )
}

export { Switch }
