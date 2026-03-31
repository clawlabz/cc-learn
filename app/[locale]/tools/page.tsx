"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const toolCategories = [
  {
    category: "fileOps",
    tools: [
      "fileRead",
      "fileWrite",
      "fileEdit",
      "glob",
      "notebookEdit",
    ],
  },
  {
    category: "shell",
    tools: ["bash", "powerShell", "repl", "sleep"],
  },
  {
    category: "search",
    tools: ["grep", "webSearch"],
  },
  {
    category: "web",
    tools: ["webFetch", "toolSearch"],
  },
  {
    category: "mcp",
    tools: ["mcp", "mcpAuth", "listMcp", "readMcp", "lsp"],
  },
  {
    category: "agent",
    tools: [
      "agent",
      "sendMessage",
      "teamCreate",
      "teamDelete",
      "taskCreate",
      "taskUpdate",
      "taskGet",
      "taskList",
      "taskOutput",
      "taskStop",
      "planMode",
      "exitPlanMode",
      "worktree",
      "exitWorktree",
      "remoteTrigger",
      "cron",
      "skill",
      "syntheticOutput",
      "askQuestion",
      "brief",
      "todo",
      "config",
    ],
  },
];

export default function ToolsPage() {
  const t = useTranslations();
  const [selectedCategory, setSelectedCategory] = useState("fileOps");

  const currentCategory = toolCategories.find(
    (c) => c.category === selectedCategory
  );

  return (
    <div className="min-h-screen py-20">
      <div className="container-base">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="font-display text-5xl font-bold mb-4">
            {t("tools.title")}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            {t("tools.subtitle")}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-border pb-6">
          {toolCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === cat.category
                  ? "bg-cyan text-bg-primary"
                  : "bg-bg-secondary text-text-secondary hover:text-text-primary"
              }`}
            >
              {t(`tools.${cat.category}`)}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        {currentCategory && (
          <div className="grid grid-1 md:grid-2 gap-6">
            {currentCategory.tools.map((tool) => (
              <Card key={tool}>
                <Badge variant="cyan" className="mb-3">
                  {t(`tools.${selectedCategory}`)}
                </Badge>
                <h3 className="font-display text-xl font-bold mb-2 text-text-primary">
                  {t(`tools.tools.${tool}.title`)}
                </h3>
                <p className="text-text-secondary">
                  {t(`tools.tools.${tool}.desc`)}
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
