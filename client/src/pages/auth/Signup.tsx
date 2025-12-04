import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputText } from "@/components/ui/custom-form-fields";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useLocation } from "wouter";
import { Leaf, ArrowRight } from "lucide-react";
import generatedImage from "@assets/generated_images/modern_digital_agriculture_background_with_tablet_and_crops.png";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function Signup() {
  const [, setLocation] = useLocation();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(signupSchema)
  });

  const onSubmit = async (data: any) => {
    // Mock signup
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Signup data:", data);
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left Side - Hero */}
      <div className="hidden md:block relative bg-zinc-900">
        <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10" />
        <img 
          src={generatedImage} 
          alt="Agriculture background" 
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="relative z-20 flex flex-col justify-between h-full p-12 text-white">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="font-heading font-bold text-2xl">AgriTrack Pro</span>
          </div>
          <div className="space-y-4 max-w-md backdrop-blur-sm bg-black/10 p-6 rounded-xl">
            <h2 className="font-heading text-3xl font-bold leading-tight text-white">
              Join the Future of Farming
            </h2>
            <p className="text-zinc-200 text-lg">
              Create an account today to start tracking your harvests, managing resources, and optimizing your yield.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-6 bg-background">
        <Card className="w-full max-w-md border-0 shadow-none sm:border sm:shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
            <CardDescription>
              Enter your details below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <InputText
                label="Full Name"
                placeholder="John Appleseed"
                error={errors.name?.message as string}
                {...register("name")}
              />
              <InputText
                label="Email"
                type="email"
                placeholder="farmer@example.com"
                error={errors.email?.message as string}
                {...register("email")}
              />
              <InputText
                label="Password"
                type="password"
                placeholder="••••••••"
                error={errors.password?.message as string}
                {...register("password")}
              />
              <InputText
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                error={errors.confirmPassword?.message as string}
                {...register("confirmPassword")}
              />
              <Button type="submit" className="w-full h-11 text-base" disabled={isSubmitting}>
                {isSubmitting ? "Creating account..." : "Create Account"}
                {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
            <div className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
