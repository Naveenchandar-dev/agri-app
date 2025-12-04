import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  InputText, 
  InputNumber, 
  SelectDropdown, 
  Checkbox, 
  RadioButton, 
  Textarea, 
  FileUpload, 
  MultiSelect 
} from "@/components/ui/custom-form-fields";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Save, Send, Loader2 } from "lucide-react";

// Comprehensive schema matching the requirements
const formSchema = z.object({
  // Section 1: General Info
  reportTitle: z.string().min(3, "Title is required"),
  fieldLocation: z.string().min(1, "Location is required"),
  inspectionDate: z.string().min(1, "Date is required"),
  inspectorName: z.string().min(2, "Inspector name is required"),
  
  // Section 2: Crop Details
  cropType: z.string().min(1, "Please select a crop type"),
  growthStage: z.string().min(1, "Growth stage is required"),
  plantHeight: z.string().transform(val => parseFloat(val)).pipe(z.number().min(0, "Must be positive")),
  
  // Section 3: Observations
  pestObserved: z.enum(["yes", "no"]),
  pestType: z.array(z.string()).optional(),
  notes: z.string().optional(),
  
  // Section 4: Conditions & Confirmation
  irrigationActive: z.boolean().default(false),
  fertilizerApplied: z.boolean().default(false),
  attachments: z.any().optional(), // simplified for mock
});

export default function FormPage() {
  const { toast } = useToast();
  const { control, register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reportTitle: "",
      fieldLocation: "",
      inspectionDate: new Date().toISOString().split('T')[0],
      inspectorName: "",
      cropType: "",
      growthStage: "vegetative",
      plantHeight: "",
      pestObserved: "no",
      pestType: [],
      notes: "",
      irrigationActive: false,
      fertilizerApplied: false,
    }
  });

  const pestObserved = watch("pestObserved");

  const onSubmit = async (data: any) => {
    console.log("Form Data:", data);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Report Submitted Successfully",
      description: "Your field inspection report has been saved to the database.",
      variant: "default",
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading text-foreground">New Field Report</h1>
          <p className="text-muted-foreground mt-1">Complete the form below to log field conditions and observations.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        
        {/* Section 1: General Information */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-primary">General Information</CardTitle>
            <CardDescription>Basic details about the inspection</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputText
              label="Report Title"
              placeholder="e.g. Week 4 Corn Inspection"
              error={errors.reportTitle?.message as string}
              {...register("reportTitle")}
            />
            <InputText
              label="Inspector Name"
              placeholder="Full Name"
              error={errors.inspectorName?.message as string}
              {...register("inspectorName")}
            />
            <Controller
              control={control}
              name="fieldLocation"
              render={({ field }) => (
                <SelectDropdown
                  label="Field Location"
                  placeholder="Select Field Sector"
                  options={[
                    { value: "north-sector", label: "North Sector (Wheat)" },
                    { value: "east-sector", label: "East Sector (Corn)" },
                    { value: "south-sector", label: "South Sector (Soy)" },
                    { value: "west-sector", label: "West Sector (Fallow)" },
                  ]}
                  value={field.value}
                  onValueChange={field.onChange}
                  error={errors.fieldLocation?.message as string}
                />
              )}
            />
            <InputText
              label="Inspection Date"
              type="date"
              error={errors.inspectionDate?.message as string}
              {...register("inspectionDate")}
            />
          </CardContent>
        </Card>

        {/* Section 2: Crop Details */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-primary">Crop Data</CardTitle>
            <CardDescription>Specific measurements and crop status</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Controller
              control={control}
              name="cropType"
              render={({ field }) => (
                <SelectDropdown
                  label="Crop Type"
                  placeholder="Select Crop"
                  options={[
                    { value: "corn", label: "Corn (Maize)" },
                    { value: "wheat", label: "Wheat" },
                    { value: "soybeans", label: "Soybeans" },
                    { value: "barley", label: "Barley" },
                  ]}
                  value={field.value}
                  onValueChange={field.onChange}
                  error={errors.cropType?.message as string}
                />
              )}
            />
            
            <Controller
              control={control}
              name="growthStage"
              render={({ field }) => (
                <RadioButton
                  label="Growth Stage"
                  options={[
                    { value: "germination", label: "Germination" },
                    { value: "vegetative", label: "Vegetative" },
                    { value: "flowering", label: "Flowering" },
                    { value: "maturation", label: "Maturation" },
                  ]}
                  value={field.value}
                  onValueChange={field.onChange}
                  error={errors.growthStage?.message as string}
                />
              )}
            />

            <InputNumber
              label="Avg. Plant Height (cm)"
              placeholder="0.00"
              step="0.1"
              error={errors.plantHeight?.message as string}
              {...register("plantHeight")}
            />
          </CardContent>
        </Card>

        {/* Section 3: Observations */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-primary">Field Observations</CardTitle>
            <CardDescription>Pests, diseases, and other notes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Controller
                control={control}
                name="pestObserved"
                render={({ field }) => (
                  <RadioButton
                    label="Pests Observed?"
                    options={[
                      { value: "yes", label: "Yes, pests detected" },
                      { value: "no", label: "No pests visible" },
                    ]}
                    value={field.value}
                    onValueChange={field.onChange}
                    error={errors.pestObserved?.message as string}
                  />
                )}
              />

              {pestObserved === "yes" && (
                <Controller
                  control={control}
                  name="pestType"
                  render={({ field }) => (
                    <MultiSelect
                      label="Pest Types (Select all that apply)"
                      options={[
                        { value: "aphids", label: "Aphids" },
                        { value: "beetles", label: "Beetles" },
                        { value: "moths", label: "Moths/Larvae" },
                        { value: "rodents", label: "Rodents" },
                      ]}
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.pestType?.message as string}
                    />
                  )}
                />
              )}
            </div>

            <div className="flex gap-6 flex-wrap">
               <Controller
                control={control}
                name="irrigationActive"
                render={({ field }) => (
                  <Checkbox
                    id="irrigation"
                    label="Irrigation System Active"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
               <Controller
                control={control}
                name="fertilizerApplied"
                render={({ field }) => (
                  <Checkbox
                    id="fertilizer"
                    label="Fertilizer Applied Recently"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </div>

            <Textarea
              label="Additional Notes"
              placeholder="Describe weather conditions, soil state, or specific issues..."
              className="h-32"
              {...register("notes")}
            />

            <FileUpload
              label="Upload Photos or Documents"
              onChange={(file) => console.log(file)}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4 pb-12">
          <Button type="button" variant="outline" className="w-32">Cancel</Button>
          <Button type="submit" className="w-48 gap-2" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Submit Report
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
