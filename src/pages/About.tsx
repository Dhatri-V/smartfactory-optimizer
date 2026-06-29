import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export default function About() {
  return (
    <div className="h-full overflow-y-auto"><div className="container max-w-screen-md mx-auto px-4 py-8 space-y-8 pb-20">
      <div className="space-y-2 mb-8 text-center">
        <h1 className="text-3xl font-display font-bold">About the Project</h1>
        <p className="text-muted-foreground text-lg">Academic implementation of Operations Research.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Title</p>
              <p className="font-medium">SmartFactory Optimizer</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Course</p>
              <p className="font-medium">Operations Research</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Department</p>
              <p className="font-medium">Computer Science</p>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-4">Team</h3>
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-primary/10 text-primary">SN</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">Student Name</p>
                <p className="text-sm text-muted-foreground">Lead Developer</p>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-3">Project Objectives</h3>
            <ul className="list-disc pl-5 space-y-2 text-muted-foreground text-sm">
              <li>Implement Linear Programming algorithms in a real-world web application context.</li>
              <li>Provide an interactive visualization of resource allocation and constraint binding.</li>
              <li>Demonstrate how mathematical models drive tangible business profit improvements.</li>
            </ul>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-3">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Framer Motion', 'Wouter'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-muted rounded-full text-xs font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          <Separator />

          <div>
             <h3 className="font-semibold mb-2">Academic Context</h3>
             <p className="text-muted-foreground text-sm leading-relaxed">
               This project demonstrates the application of Linear Programming as taught in the Operations Research curriculum. It bridges the gap between theoretical simplex/grid-search algorithms and practical, user-facing software.
             </p>
          </div>

        </CardContent>
      </Card>
    </div></div>
  );
}
