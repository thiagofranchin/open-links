"use client";

import { useEffect, useState } from "react";

import { Switch } from "@/components/ui/switch";
import { Candy, Bone, Banana, Balloon, Moon, Sun } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Cta } from "@/app/components/cta";

export default function Home() {
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkTheme);
  }, [isDarkTheme]);

  const textColor = isDarkTheme ? "text-white" : "text-black";
  const borderColor = isDarkTheme ? "border-white" : "border-black";

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 -z-20 bg-[url('/bg-mobile-light.png')] md:bg-[url('/bg-desktop-light.png')] bg-cover bg-center bg-no-repeat transition-opacity duration-700 ease-in-out ${
          isDarkTheme ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 -z-10 bg-[url('/bg-mobile.png')] md:bg-[url('/bg-desktop.png')] bg-cover bg-center bg-no-repeat transition-opacity duration-700 ease-in-out ${
          isDarkTheme ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="flex min-h-screen flex-col items-center justify-center max-w-147 mx-auto px-6">
        <div className={`my-6 items-center flex flex-col ${textColor}`}>
          <div
            className={`relative h-28 w-28 overflow-hidden rounded-full border-2 ${borderColor}`}
          >
            <Image
              src="/avatar-light.png"
              alt="Avatar no tema claro"
              fill
              sizes="112px"
              className={`object-cover transition-opacity duration-700 ease-in-out ${
                isDarkTheme ? "opacity-0" : "opacity-100"
              }`}
            />
            <Image
              src="/avatar.png"
              alt="Avatar no tema escuro"
              fill
              sizes="112px"
              className={`object-cover transition-opacity duration-700 ease-in-out ${
                isDarkTheme ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
          <p className="mt-2">@thiagofranchin</p>      
        </div>
        <Switch
          checked={!isDarkTheme}
          onCheckedChange={(checked) => setIsDarkTheme(!checked)}
          className="mt-2 cursor-pointer"
          checkedIcon={<Sun className="size-4" />}
          uncheckedIcon={<Moon className="size-4" />}
        />
        <div className="flex flex-col gap-1 my-6 w-full">
          <Cta 
            label="Inscreva-se no meu canal"   
            href={"https://www.youtube.com/@ThiagoFranchin"}
            externalLink
            isDarkTheme={isDarkTheme}
          />
          <Cta 
            label="Conheça o meu blog"   
            href={"https://site-blog-ex.vercel.app/blog"}
            externalLink
            isDarkTheme={isDarkTheme}
          />
          <Cta 
            label="Veja o meu portfólio"   
            href={"https://site-blog-ex.vercel.app"}
            externalLink
            isDarkTheme={isDarkTheme}
          />
          <Cta 
            label="Conheça meus projetos"   
            href={"https://github.com/thiagofranchin"}
            externalLink
            isDarkTheme={isDarkTheme}
          />
        </div>
        <div className={`flex flex-row gap-6 py-6 ${textColor}`}>
          <Link href="#"><Candy className="mr-2" /></Link>
          <Link href="#"><Bone className="mr-2" /></Link>
          <Link href="#"><Banana className="mr-2" /></Link>
          <Link href="#"><Balloon className="mr-2" /></Link>
        </div>
        <footer className={`flex items-center mt-4 ${textColor}`}>        
          <p className="mt-6">
            Feito com ❤️ por 
            <Link 
              href="https://www.linkedin.com/in/thiagofranchin/" 
              target="_blank" 
              className="underline ml-1"
            >
              Thiago Franchin
            </Link>         
            
          </p>
        </footer>
      </div>
    </div>
  );
}
