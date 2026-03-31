import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const services = [
    "api",
    "mcp",
    "analytics",
    "oauth",
    "lsp",
    "compact",
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container-base">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="font-display text-5xl font-bold mb-4">
            {t("services.title")}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-1 md:grid-2 gap-8">
          {services.map((service) => (
            <Card key={service}>
              <div className="mb-4">
                <h3 className="font-display text-2xl font-bold text-cyan mb-2">
                  {t(`services.${service}.title`)}
                </h3>
                <Badge variant="cyan" className="text-xs">
                  {t(`services.${service}.path`)}
                </Badge>
              </div>
              <p className="text-text-secondary mb-6">
                {t(`services.${service}.desc`)}
              </p>
              <ul className="space-y-2">
                {t
                  .raw(`services.${service}.items`)
                  .map((item: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-text-secondary"
                    >
                      <span className="text-cyan mt-1">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
