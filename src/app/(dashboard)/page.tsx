

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";



export default async function Home() {

  return (
    <div className="p-6 min-h-screen">
      <Card>
        <CardContent className="p-6 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight">
            data
          </h2>
          <Button>Click me</Button>
        </CardContent>
      </Card>
    </div>
  );
}