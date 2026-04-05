import { Button } from "@/components/ui/button";
import Link, { LinkProps } from 'next/link';

type CtaProps = {
  label: string;
  externalLink?: boolean;
  isDarkTheme?: boolean;
} & LinkProps;

export const Cta = ({ label, href, externalLink, isDarkTheme = true }: CtaProps) => {
  return (
    <div className="flex flex-col mt-4">
      <Button
        variant="secondary"
        className={`cursor-pointer w-full d-block py-6 rounded-b-md ${
          isDarkTheme
            ? "bg-white/20 text-white border border-white hover:bg-white/10"
            : "bg-black/10 text-black border border-black hover:bg-black/5"
        }`}
        asChild
      >
        <Link href={href} target={externalLink ? "_blank" : "_self"}>{label}</Link>
      </Button>
    </div>
  );
}
  
