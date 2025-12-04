import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Code, Layers, Terminal } from "lucide-react";

export default function Documentation() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading text-foreground">Project Documentation</h1>
          <p className="text-muted-foreground mt-1">Technical overview, setup guide, and source code.</p>
        </div>
        <a href="/agritrack-frontend.zip" download>
          <Button className="gap-2 shadow-lg shadow-primary/20">
            <Download className="h-4 w-4" />
            Download Source Code
          </Button>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-2 text-primary mb-2">
              <FileText className="h-5 w-5" />
              <h3 className="font-bold uppercase text-sm tracking-wider">Overview</h3>
            </div>
            <CardTitle>AgriTrack Pro Frontend Prototype</CardTitle>
            <CardDescription>
              A high-fidelity React prototype for a modern farm management system.
            </CardDescription>
          </CardHeader>
          <CardContent className="prose prose-zinc dark:prose-invert max-w-none">
            <p>
              This application is designed to demonstrate the user interface and user experience for the AgriTrack Pro platform. 
              It features a responsive design, interactive charts, and complex form handling logic.
            </p>
            
            <h3 className="text-lg font-bold mt-6 mb-2">Key Features</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Authentication Flows:</strong> Login and Signup screens with validation.</li>
              <li><strong>Dashboard:</strong> Real-time visualization of farm metrics using Recharts.</li>
              <li><strong>Field Reports:</strong> Complex multi-step forms with conditional logic and validation.</li>
              <li><strong>Design System:</strong> Custom Tailwind theme with agricultural color palette.</li>
            </ul>

            <h3 className="text-lg font-bold mt-6 mb-2">Architecture</h3>
            <p>
              The project is built using a modern React stack:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 not-prose">
              <div className="bg-muted/30 p-4 rounded-lg border">
                <div className="flex items-center gap-2 font-bold mb-2">
                  <Code className="h-4 w-4 text-primary" />
                  Core
                </div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>React 18+</li>
                  <li>Vite</li>
                  <li>TypeScript</li>
                  <li>Wouter (Routing)</li>
                </ul>
              </div>
              <div className="bg-muted/30 p-4 rounded-lg border">
                <div className="flex items-center gap-2 font-bold mb-2">
                  <Layers className="h-4 w-4 text-primary" />
                  UI & Styling
                </div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>Tailwind CSS v4</li>
                  <li>Shadcn UI</li>
                  <li>Lucide Icons</li>
                  <li>Recharts</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-sm bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Quick Start</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-medium text-sm flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  Install Dependencies
                </h4>
                <div className="bg-black/80 text-white p-2 rounded text-xs font-mono">
                  npm install
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  Run Development Server
                </h4>
                <div className="bg-black/80 text-white p-2 rounded text-xs font-mono">
                  npm run dev:client
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Folder Structure</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm font-mono text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-primary">📁</span> client/src/components
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">📁</span> client/src/pages
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">📁</span> client/src/hooks
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">📁</span> client/src/lib
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
