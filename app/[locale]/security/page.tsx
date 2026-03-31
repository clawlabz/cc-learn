import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Shield } from "lucide-react";

export default async function SecurityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const layers = [
    {
      key: "layer1",
      color: "cyan",
      icon: "🎯",
    },
    {
      key: "layer2",
      color: "amber",
      icon: "🔒",
    },
    {
      key: "layer3",
      color: "green",
      icon: "⚡",
    },
  ];

  const bashFiles = [
    "bashTool",
    "bashSecurity",
    "bashPermissions",
    "readOnlyValidation",
    "sedValidation",
    "pathValidation",
  ];

  const modes = [
    { key: "default", color: "cyan" },
    { key: "bypass", color: "amber" },
    { key: "sandbox", color: "green" },
    { key: "auto", color: "cyan" },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container-base">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="font-display text-5xl font-bold mb-4 flex items-center gap-4">
            <Shield className="w-12 h-12 text-cyan" />
            {t("security.title")}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            {t("security.subtitle")}
          </p>
        </div>

        {/* Three Layers */}
        <section className="mb-20">
          <div className="grid grid-1 md:grid-3 gap-6">
            {layers.map((layer) => (
              <Card key={layer.key}>
                <div className="mb-4">
                  <span className="text-3xl">{layer.icon}</span>
                  <h3 className={`font-display text-xl font-bold mt-3 text-${layer.color}`}>
                    {t(`security.${layer.key}.title`)}
                  </h3>
                </div>
                <p className="text-text-secondary mb-6">
                  {t(`security.${layer.key}.desc`)}
                </p>
                <ul className="space-y-2">
                  {t
                    .raw(`security.${layer.key}.items`)
                    .map((item: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <span className={`text-${layer.color} font-bold`}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>

        {/* Bash Security Files */}
        <section className="mb-20">
          <h2 className="font-display text-3xl font-bold mb-8">
            {t("security.bashFiles.title")}
          </h2>
          <div className="grid grid-2 md:grid-3 gap-4">
            {bashFiles.map((file) => {
              const fileData = t.raw(`security.bashFiles.files.${file}`);
              return (
                <Card key={file} className="text-center">
                  <h3 className="font-mono text-sm font-bold text-cyan mb-2">
                    {file}.ts
                  </h3>
                  <p className="text-text-secondary text-sm">{fileData}</p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Permission Modes */}
        <section>
          <h2 className="font-display text-3xl font-bold mb-8">
            {t("security.modes.title")}
          </h2>
          <div className="space-y-4 max-w-2xl">
            {modes.map((mode) => (
              <Card
                key={mode.key}
                className={`border-l-4 border-${mode.color}`}
              >
                <div className="flex items-start gap-4">
                  <Badge variant={mode.color as any}>
                    {mode.key}
                  </Badge>
                  <p className="text-text-secondary">
                    {t(`security.modes.${mode.key}`)}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
