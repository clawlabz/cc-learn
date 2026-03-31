"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Search } from "lucide-react";

const commandCategories = [
  {
    category: "git",
    commands: [
      "commit",
      "review",
      "branch",
      "diff",
      "autofixPr",
      "commitPushPr",
      "prComments",
      "installGithub",
      "bughunter",
    ],
  },
  {
    category: "config",
    commands: [
      "config",
      "env",
      "model",
      "outputStyle",
      "theme",
      "color",
      "keybindings",
      "permissions",
      "privacy",
    ],
  },
  {
    category: "auth",
    commands: ["login", "logout", "oauthRefresh", "installSlack", "install"],
  },
  {
    category: "diagnostics",
    commands: [
      "doctor",
      "debugTool",
      "heapdump",
      "perfIssue",
      "stats",
      "cost",
      "usage",
      "extraUsage",
    ],
  },
  {
    category: "agent",
    commands: [
      "agents",
      "tasks",
      "fork",
      "resume",
      "session",
      "summary",
      "backfill",
    ],
  },
  {
    category: "mcp",
    commands: [
      "mcp",
      "skills",
      "plugin",
      "reloadPlugins",
      "hooks",
      "advisor",
    ],
  },
  {
    category: "ide",
    commands: [
      "ide",
      "bridge",
      "desktop",
      "mobile",
      "voice",
      "vim",
      "statusline",
      "terminalSetup",
    ],
  },
  {
    category: "utils",
    commands: [
      "compact",
      "plan",
      "memory",
      "context",
      "clear",
      "copy",
      "export",
      "files",
      "help",
      "version",
      "upgrade",
      "fast",
      "feedback",
      "issue",
      "status",
      "share",
      "rename",
      "rewind",
      "tag",
      "teleport",
      "releaseNotes",
      "sandboxToggle",
      "mockLimits",
      "resetLimits",
      "rateLimitOptions",
      "onboarding",
      "init",
      "goodClaude",
      "stickers",
      "btw",
      "effort",
      "ctxViz",
      "antTrace",
      "chrome",
      "securityReview",
      "ultraplan",
      "thinkback",
      "thinkbackPlay",
      "insights",
      "passes",
      "addDir",
      "remoteEnv",
      "remoteSetup",
      "breakCache",
      "exit",
    ],
  },
];

export default function CommandsPage() {
  const t = useTranslations();
  const [selectedCategory, setSelectedCategory] = useState("git");
  const [searchQuery, setSearchQuery] = useState("");

  const currentCategory = commandCategories.find(
    (c) => c.category === selectedCategory
  );

  const filteredCommands = useMemo(() => {
    if (!currentCategory) return [];
    if (!searchQuery) return currentCategory.commands;

    return currentCategory.commands.filter((cmd) => {
      const title = t(`commands.commands.${cmd}`);
      return (
        cmd.toLowerCase().includes(searchQuery.toLowerCase()) ||
        title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }, [currentCategory, searchQuery, t]);

  return (
    <div className="min-h-screen py-20">
      <div className="container-base">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="font-display text-5xl font-bold mb-4">
            {t("commands.title")}
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl">
            {t("commands.subtitle")}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 relative max-w-md">
          <Search className="absolute left-3 top-3 w-5 h-5 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search commands..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-bg-secondary border border-border rounded-lg text-text-primary focus:outline-none focus:border-cyan"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-border pb-6">
          {commandCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(cat.category)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === cat.category
                  ? "bg-cyan text-bg-primary"
                  : "bg-bg-secondary text-text-secondary hover:text-text-primary"
              }`}
            >
              {t(`commands.categories.${cat.category}`)}
            </button>
          ))}
        </div>

        {/* Commands List */}
        {currentCategory && (
          <div className="space-y-3 max-w-4xl">
            {filteredCommands.length > 0 ? (
              filteredCommands.map((cmd) => (
                <Card key={cmd} className="py-4 px-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-mono font-bold text-cyan text-sm">
                        /{cmd}
                      </h3>
                      <p className="text-text-secondary text-sm mt-1">
                        {t(`commands.commands.${cmd}`)}
                      </p>
                    </div>
                    <Badge variant="cyan" className="flex-shrink-0">
                      {t(`commands.categories.${selectedCategory}`)}
                    </Badge>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-text-secondary">
                  No commands found matching "{searchQuery}"
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
