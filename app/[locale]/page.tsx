import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { ArchitecturePreview } from "@/components/sections/ArchitecturePreview";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero locale={locale} />
      <Stats />
      <FeatureGrid />
      <ArchitecturePreview />
    </>
  );
}
