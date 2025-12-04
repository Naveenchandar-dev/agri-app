import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox as BaseCheckbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea as BaseTextarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Upload, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BaseFieldProps {
  label: string;
  error?: string;
  className?: string;
  id?: string;
}

export const InputText = React.forwardRef<HTMLInputElement, BaseFieldProps & React.InputHTMLAttributes<HTMLInputElement>>(
  ({ label, error, className, id, ...props }, ref) => {
    const compId = id || props.name;
    return (
      <div className={cn("space-y-2", className)}>
        <Label htmlFor={compId} className={cn(error && "text-destructive")}>{label}</Label>
        <Input 
          id={compId} 
          ref={ref} 
          className={cn(error && "border-destructive focus-visible:ring-destructive")} 
          {...props} 
        />
        {error && <p className="text-sm text-destructive font-medium">{error}</p>}
      </div>
    );
  }
);

export const InputNumber = React.forwardRef<HTMLInputElement, BaseFieldProps & React.InputHTMLAttributes<HTMLInputElement>>(
  ({ label, error, className, id, ...props }, ref) => {
    const compId = id || props.name;
    return (
      <div className={cn("space-y-2", className)}>
        <Label htmlFor={compId} className={cn(error && "text-destructive")}>{label}</Label>
        <Input 
          id={compId} 
          type="number" 
          ref={ref} 
          className={cn(error && "border-destructive focus-visible:ring-destructive")} 
          {...props} 
        />
        {error && <p className="text-sm text-destructive font-medium">{error}</p>}
      </div>
    );
  }
);

interface SelectDropdownProps extends BaseFieldProps {
  options: { value: string; label: string }[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export const SelectDropdown = ({ 
  label, 
  error, 
  options, 
  value, 
  onValueChange, 
  placeholder = "Select an option", 
  className,
  id
}: SelectDropdownProps) => {
  return (
    <div className={cn("space-y-2", className)}>
      <Label className={cn(error && "text-destructive")}>{label}</Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className={cn(error && "border-destructive focus:ring-destructive")}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-sm text-destructive font-medium">{error}</p>}
    </div>
  );
};

export const Checkbox = ({ 
  label, 
  checked, 
  onCheckedChange, 
  error, 
  className,
  id 
}: BaseFieldProps & { checked?: boolean; onCheckedChange?: (checked: boolean) => void }) => {
  return (
    <div className={cn("flex items-start space-x-3 space-y-0", className)}>
      <BaseCheckbox 
        id={id} 
        checked={checked} 
        onCheckedChange={onCheckedChange} 
        className={cn(error && "border-destructive")}
      />
      <div className="grid gap-1.5 leading-none">
        <Label htmlFor={id} className={cn("cursor-pointer", error && "text-destructive")}>
          {label}
        </Label>
        {error && <p className="text-sm text-destructive font-medium">{error}</p>}
      </div>
    </div>
  );
};

export const RadioButton = ({ 
  label, 
  options, 
  value, 
  onValueChange, 
  error, 
  className 
}: BaseFieldProps & { 
  options: { value: string; label: string }[]; 
  value?: string; 
  onValueChange?: (value: string) => void 
}) => {
  return (
    <div className={cn("space-y-3", className)}>
      <Label className={cn(error && "text-destructive")}>{label}</Label>
      <RadioGroup value={value} onValueChange={onValueChange} className="flex flex-col space-y-1">
        {options.map((opt) => (
          <div key={opt.value} className="flex items-center space-x-3 space-y-0">
            <RadioGroupItem value={opt.value} id={opt.value} />
            <Label htmlFor={opt.value} className="font-normal cursor-pointer">
              {opt.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
      {error && <p className="text-sm text-destructive font-medium">{error}</p>}
    </div>
  );
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, BaseFieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ label, error, className, id, ...props }, ref) => {
    const compId = id || props.name;
    return (
      <div className={cn("space-y-2", className)}>
        <Label htmlFor={compId} className={cn(error && "text-destructive")}>{label}</Label>
        <BaseTextarea 
          id={compId} 
          ref={ref} 
          className={cn("min-h-[100px]", error && "border-destructive focus-visible:ring-destructive")} 
          {...props} 
        />
        {error && <p className="text-sm text-destructive font-medium">{error}</p>}
      </div>
    );
  }
);

export const FileUpload = ({ 
  label, 
  error, 
  onChange, 
  className 
}: BaseFieldProps & { onChange?: (file: File | null) => void }) => {
  const [fileName, setFileName] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      setFileName(file.name);
      onChange?.(file);
    }
  };

  const clearFile = () => {
    setFileName(null);
    if (inputRef.current) inputRef.current.value = "";
    onChange?.(null);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <Label className={cn(error && "text-destructive")}>{label}</Label>
      
      {!fileName ? (
        <div 
          className={cn(
            "border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors",
            error ? "border-destructive bg-destructive/5" : "border-muted-foreground/25"
          )}
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-sm font-medium text-muted-foreground">Click to upload or drag and drop</p>
          <p className="text-xs text-muted-foreground/75 mt-1">PDF, PNG, JPG (max 5MB)</p>
          <input 
            ref={inputRef}
            type="file" 
            className="hidden" 
            onChange={handleFileChange}
            accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
          />
        </div>
      ) : (
        <div className="flex items-center justify-between p-3 border rounded-md bg-muted/20">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-8 w-8 bg-primary/10 rounded flex items-center justify-center text-primary">
              <FileText className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium truncate">{fileName}</span>
          </div>
          <Button variant="ghost" size="icon" onClick={clearFile} className="h-8 w-8 text-muted-foreground hover:text-destructive">
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}
      
      {error && <p className="text-sm text-destructive font-medium">{error}</p>}
    </div>
  );
};

export const MultiSelect = ({
  label,
  options,
  value = [],
  onChange,
  error,
  className
}: BaseFieldProps & {
  options: { value: string; label: string }[];
  value?: string[];
  onChange?: (value: string[]) => void;
}) => {
  return (
    <div className={cn("space-y-2", className)}>
      <Label className={cn(error && "text-destructive")}>{label}</Label>
      <div className="grid grid-cols-2 gap-2 border rounded-md p-3">
        {options.map((opt) => (
          <div key={opt.value} className="flex items-center space-x-2">
            <BaseCheckbox
              id={`ms-${opt.value}`}
              checked={value.includes(opt.value)}
              onCheckedChange={(checked) => {
                if (checked) {
                  onChange?.([...value, opt.value]);
                } else {
                  onChange?.(value.filter((v) => v !== opt.value));
                }
              }}
            />
            <Label htmlFor={`ms-${opt.value}`} className="font-normal cursor-pointer text-sm">
              {opt.label}
            </Label>
          </div>
        ))}
      </div>
      {error && <p className="text-sm text-destructive font-medium">{error}</p>}
    </div>
  );
};
