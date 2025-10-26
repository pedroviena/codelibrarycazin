'use client';

import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Github, User } from "lucide-react";
import Link from 'next/link';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2">
         <Button variant="ghost" size="icon" asChild>
            <Link href="#">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
            </Link>
        </Button>
        <Button variant="ghost" size="icon" asChild>
            <Link href="#">
                <User className="h-5 w-5" />
                <span className="sr-only">Perfil</span>
            </Link>
        </Button>
      </div>
    </header>
  );
}
