import { ModeToggle } from "@/components/toggle-mode";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
// import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/ui/icons";
import { MenuIcon } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="z-1000 sticky z-50 flex w-full items-center justify-between bg-background py-4 text-foreground">
      <h1 className="text-xl font-extrabold italic text-orange-600 hover:underline">
        <Link href="/">Modifio</Link>
      </h1>
      <div className="hidden gap-1 md:flex md:gap-2 lg:gap-4">
        <Button variant="link" className="text-md font-semibold">
          <Link href="/">Home</Link>
        </Button>
        <Link href="/about">
          <Button variant="link" className="text-md font-semibold">
            About
          </Button>
        </Link>
        <Link href="/privacy-policy">
          <Button variant="link" className="text-md font-semibold">
            Privacy Policy
          </Button>
        </Link>
      </div>
      <div className="flex gap-4">
        <ModeToggle className="hidden md:flex" />
        <Link target="_blank" href="https://github.com/">
          <Button
            variant={"outline"}
            className="hidden items-center gap-2 rounded-full font-bold md:flex"
            size="icon"
          >
            <Icons.github className="h-6 w-6" />
          </Button>
        </Link>
      </div>

      {/* MOBILE NAV */}
      <Sheet>
        <SheetTrigger className="block p-3 md:hidden">
          <span className="text-2xl">
            <MenuIcon />
          </span>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetDescription>
              <div className="w-full space-y-4">
                <Link href="/">
                  <Button
                    variant="link"
                    className="text-md w-full font-semibold"
                  >
                    Home
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    variant="link"
                    className="text-md w-full font-semibold"
                  >
                    About
                  </Button>
                </Link>
                <Link href="/privacy-policy">
                  <Button
                    variant="link"
                    className="text-md w-full font-semibold"
                  >
                    Privacy Policy
                  </Button>
                </Link>
              </div>
              <div className="mt-4 flex items-center justify-center gap-4">
                <ModeToggle className="flex md:hidden" />
                <Link target="_blank" href="https://github.com/">
                  <Button
                    variant={"outline"}
                    className="flex items-center gap-2 rounded-full font-bold md:hidden"
                    size="icon"
                  >
                    <Icons.github className="h-6 w-6" />
                  </Button>
                </Link>
              </div>
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
