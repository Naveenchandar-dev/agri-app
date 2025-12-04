import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputText } from "@/components/ui/custom-form-fields";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useLocation } from "wouter";
import { Leaf, ArrowRight } from "lucide-react";
import generatedImage from "@assets/generated_images/modern_digital_agriculture_background_with_tablet_and_crops.png";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const [, setLocation] = useLocation();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: any) => {
    // Mock login
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Login data:", data);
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
              Empowering Farmers with Data-Driven Insights
            </h2>
            <p className="text-zinc-200 text-lg">
              Manage your crops, track yields, and optimize your farm's productivity with our comprehensive digital solution.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-6 bg-background">
        <Card className="w-full max-w-md border-0 shadow-none sm:border sm:shadow-lg">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
            <CardDescription>
              Enter your email to sign in to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
              <div className="flex items-center justify-between text-sm">
                <Link href="/forgot-password" className="text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Button type="submit" className="w-full h-11 text-base" disabled={isSubmitting}>
                {isSubmitting ? "Signing in..." : "Sign In"}
                {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </form>
            <div className="mt-6 text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary font-medium hover:underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
