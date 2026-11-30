"use client";

import { useTheme } from "next-themes";
import { Menu } from "@base-ui/react/menu";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const themes = [
  { value: "system", label: "Ikuti perangkat", icon: Monitor },
  { value: "light", label: "Terang", icon: Sun },
  { value: "dark", label: "Gelap", icon: Moon },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label="Pengaturan tampilan"
        render={<Button variant="ghost" size="icon" className="size-11" />}
      >
        <Sun aria-hidden="true" className="size-[1.125rem] dark:hidden" />
        <Moon aria-hidden="true" className="hidden size-[1.125rem] dark:block" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-60">
          <Menu.Popup aria-label="Tema tampilan" className="min-w-48 rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg">
            <Menu.RadioGroup value={theme ?? "system"} onValueChange={setTheme}>
              {themes.map(({ value, label, icon: Icon }) => (
                <Menu.RadioItem
                  key={value}
                  value={value}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm outline-none data-checked:font-semibold data-highlighted:bg-muted"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                  <span aria-hidden="true" className="ml-auto flex size-4 items-center">
                    <Menu.RadioItemIndicator>
                      <Check className="size-4 text-primary" />
                    </Menu.RadioItemIndicator>
                  </span>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
