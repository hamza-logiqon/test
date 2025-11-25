import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

function Switch({ className, checked, onCheckedChange, ...props }) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer inline-flex h-[22px] w-[38px] items-center rounded-full bg-gray-300 data-[state=checked]:bg-green-400 transition-colors",
        className
      )}
      checked={checked} // Make sure `checked` is passed here
      onCheckedChange={onCheckedChange} // onCheckedChange gets the new state value
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "block h-5 w-5 rounded-full bg-[#3F3F3F] data-[state=checked]:translate-x-[18px] transition-transform"
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
