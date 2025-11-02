import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Shield, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmergencyButtonProps {
  onActivate: () => void;
  isActive: boolean;
}

export const EmergencyButton = ({ onActivate, isActive }: EmergencyButtonProps) => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Button
        size="lg"
        onClick={onActivate}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onTouchStart={() => setIsPressed(true)}
        onTouchEnd={() => setIsPressed(false)}
        className={cn(
          "h-48 w-48 rounded-full shadow-2xl transition-all duration-300",
          "bg-primary hover:bg-primary/90",
          "text-primary-foreground",
          isPressed && "scale-95",
          isActive && "animate-pulse"
        )}
      >
        <div className="flex flex-col items-center gap-2">
          {isActive ? (
            <AlertCircle className="h-24 w-24" />
          ) : (
            <Shield className="h-24 w-24" />
          )}
          <span className="text-xl font-bold">
            {isActive ? "ACTIVE" : "SOS"}
          </span>
        </div>
      </Button>
      
      <p className="text-center text-sm text-muted-foreground max-w-xs">
        {isActive 
          ? "Emergency alert is active. Help is on the way."
          : "Press to activate emergency alert or say 'help help'"}
      </p>
    </div>
  );
};
