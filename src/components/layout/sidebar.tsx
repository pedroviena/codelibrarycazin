
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Wand2,
  Puzzle,
  FileCode,
  Code,
  Bot,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

const menuItems = [
  { href: '/dashboard', label: 'Painel', icon: LayoutDashboard },
  { href: '/effects', label: 'Efeitos', icon: Wand2 },
  { href: '/components', label: 'Componentes', icon: Puzzle },
  { href: '/snippets', label: 'Snippets', icon: FileCode },
  { href: '/n8n', label: 'Automações', icon: Bot },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; 
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <ButtonLogo />
          <span className="font-headline text-lg font-semibold text-primary">
            Code Library Cazin
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item.href)}
                  tooltip={item.label}
                  className={cn(
                    'group-data-[collapsible=icon]:justify-center',
                    isActive(item.href) && 'bg-primary/10 text-primary dark:bg-primary/20'
                  )}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

const ButtonLogo = () => (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Code className="h-5 w-5"/>
    </div>
)
