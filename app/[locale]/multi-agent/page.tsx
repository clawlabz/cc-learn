import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Bot, Network, Zap, Sparkles } from "lucide-react";

export default async function MultiAgentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const sections = [
    {
      key: "coordinator",
      icon: Bot,
      color: "cyan",
    },
    {
      key: "communication",
      icon: Network,
      color: "amber",
    },
    {
      key: "concurrency",
      icon: Zap,
      color: "green",
    },
    {
      key: "skills",
      icon: Sparkles,
      color: "cyan",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container-base">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="font-display text-5xl font-bold mb-4">
            {t("multiAgent.title")}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            {t("multiAgent.subtitle")}
          </p>
        </div>

        {/* Sections Grid */}
        <div className="grid grid-1 md:grid-2 gap-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.key}>
                <div className="flex items-start gap-4 mb-4">
                  <Icon className={`w-8 h-8 text-${section.color} flex-shrink-0 mt-1`} />
                  <div>
                    <h3 className={`font-display text-2xl font-bold text-${section.color}`}>
                      {t(`multiAgent.${section.key}.title`)}
                    </h3>
                    <p className="text-text-secondary text-sm mt-1">
                      {t(`multiAgent.${section.key}.desc`)}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 mt-6">
                  {t
                    .raw(`multiAgent.${section.key}.items`)
                    .map((item: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm text-text-secondary"
                      >
                        <span className={`text-${section.color} font-bold flex-shrink-0`}>
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Skills Section */}
        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold mb-8">
            {t("multiAgent.skills.title")}
          </h2>
          <Card className="mb-8">
            <p className="text-text-secondary mb-6">
              {t("multiAgent.skills.desc")}
            </p>
            <div className="grid grid-2 md:grid-4 gap-3">
              {t
                .raw("multiAgent.skills.items")
                .map((skill: string, index: number) => (
                  <div
                    key={index}
                    className="bg-bg-primary rounded px-4 py-3 border border-border hover:border-cyan transition-colors"
                  >
                    <code className="text-sm text-cyan font-mono">{skill}</code>
                  </div>
                ))}
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
