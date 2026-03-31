import { getTranslations, setRequestLocale } from "next-intl/server";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export default async function ArchitecturePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <div className="min-h-screen py-20">
      <div className="container-base">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="font-display text-5xl font-bold mb-4">
            {t("architecture.title")}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            {t("architecture.subtitle")}
          </p>
        </div>

        {/* 4-Layer Architecture */}
        <section className="mb-20">
          <h2 className="font-display text-3xl font-bold mb-12">
            {t("architecture.layers.title")}
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "architecture.layers.entry",
                desc: "architecture.layers.entryDesc",
                color: "cyan",
              },
              {
                title: "architecture.layers.query",
                desc: "architecture.layers.queryDesc",
                color: "amber",
              },
              {
                title: "architecture.layers.tool",
                desc: "architecture.layers.toolDesc",
                color: "green",
              },
              {
                title: "architecture.layers.ui",
                desc: "architecture.layers.uiDesc",
                color: "cyan",
              },
            ].map((layer, index) => (
              <Card
                key={index}
                className={`border-l-4 border-${layer.color} bg-gradient-to-r from-bg-secondary to-bg-primary`}
              >
                <h3 className={`font-display text-2xl font-bold mb-2 text-${layer.color}`}>
                  {t(layer.title)}
                </h3>
                <p className="text-text-secondary">{t(layer.desc)}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Bootstrap Flow */}
        <section className="mb-20">
          <h2 className="font-display text-3xl font-bold mb-12">
            {t("architecture.bootstrap.title")}
          </h2>
          <div className="space-y-4 max-w-2xl">
            {[
              "bootstrap.step1",
              "bootstrap.step2",
              "bootstrap.step3",
              "bootstrap.step4",
              "bootstrap.step5",
              "bootstrap.step6",
            ].map((step, index) => (
              <div key={step} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-cyan text-bg-primary font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <div className="pt-1">
                  <p className="text-text-secondary">
                    {t(`architecture.${step}`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Files */}
        <section>
          <h2 className="font-display text-3xl font-bold mb-12">
            {t("architecture.keyFiles.title")}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-bold text-cyan">File</th>
                  <th className="text-left py-3 px-4 font-bold text-cyan">Size</th>
                  <th className="text-left py-3 px-4 font-bold text-cyan">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "main.tsx",
                    size: "4,683 lines",
                    key: "architecture.keyFiles.main",
                  },
                  {
                    name: "query.ts",
                    size: "1,729 lines",
                    key: "architecture.keyFiles.query",
                  },
                  {
                    name: "QueryEngine.ts",
                    size: "1,295 lines",
                    key: "architecture.keyFiles.engine",
                  },
                  {
                    name: "Tool.ts",
                    size: "792 lines",
                    key: "architecture.keyFiles.tool",
                  },
                  {
                    name: "commands.ts",
                    size: "754 lines",
                    key: "architecture.keyFiles.commands",
                  },
                ].map((file) => (
                  <tr key={file.name} className="border-b border-border hover:bg-bg-secondary transition-colors">
                    <td className="py-3 px-4 font-mono text-cyan">{file.name}</td>
                    <td className="py-3 px-4 text-text-secondary">{file.size}</td>
                    <td className="py-3 px-4 text-text-secondary">
                      {t(file.key)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
