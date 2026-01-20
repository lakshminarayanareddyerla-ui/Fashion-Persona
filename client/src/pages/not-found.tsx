import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-black text-white p-4">
      <Card className="w-full max-w-md bg-zinc-900 border-white/10">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold font-display">404 Page Not Found</h1>
          </div>
          <p className="mt-4 text-sm text-gray-400 font-mono">
            The requested page does not exist.
          </p>

          <div className="mt-8">
            <Link href="/">
              <a className="inline-block w-full text-center bg-white text-black py-3 px-4 font-mono uppercase text-sm tracking-widest hover:bg-gray-200 transition-colors">
                Return Home
              </a>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
