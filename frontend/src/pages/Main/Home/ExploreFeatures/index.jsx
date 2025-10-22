import { useNavigate } from "react-router-dom";
import paths from "@/utils/paths";
import Workspace from "@/models/workspace";
import { useTranslation } from "react-i18next";
import { SafCard } from "@saffron/core-components/react";

export default function ExploreFeatures() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const chatWithAgent = async () => {
    const workspaces = await Workspace.all();
    if (workspaces.length > 0) {
      const firstWorkspace = workspaces[0];
      navigate(
        paths.workspace.chat(firstWorkspace.slug, {
          search: { action: "set-agent-chat" },
        })
      );
    }
  };

  const buildAgentFlow = () => navigate(paths.agents.builder());
  const setSlashCommand = async () => {
    const workspaces = await Workspace.all();
    if (workspaces.length > 0) {
      const firstWorkspace = workspaces[0];
      navigate(
        paths.workspace.chat(firstWorkspace.slug, {
          search: { action: "open-new-slash-command-modal" },
        })
      );
    }
  };

  const exploreSlashCommands = () => {
    window.open(paths.communityHub.viewMoreOfType("slash-commands"), "_blank");
  };

  const setSystemPrompt = async () => {
    const workspaces = await Workspace.all();
    if (workspaces.length > 0) {
      const firstWorkspace = workspaces[0];
      navigate(
        paths.workspace.settings.chatSettings(firstWorkspace.slug, {
          search: { action: "focus-system-prompt" },
        })
      );
    }
  };

  const managePromptVariables = () => {
    navigate(paths.settings.systemPromptVariables());
  };

  return (
    <div>
      <h1 className="text-theme-home-text uppercase text-sm font-semibold mb-4">
        {t("main-page.exploreMore.title")}
      </h1>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <FeatureCard
          title={t("main-page.exploreMore.features.customAgents.title")}
          description={t(
            "main-page.exploreMore.features.customAgents.description"
          )}
          primaryAction={t(
            "main-page.exploreMore.features.customAgents.primaryAction"
          )}
          secondaryAction={t(
            "main-page.exploreMore.features.customAgents.secondaryAction"
          )}
          onPrimaryAction={chatWithAgent}
          onSecondaryAction={buildAgentFlow}
          isNew={true}
        />
        <FeatureCard
          title={t("main-page.exploreMore.features.slashCommands.title")}
          description={t(
            "main-page.exploreMore.features.slashCommands.description"
          )}
          primaryAction={t(
            "main-page.exploreMore.features.slashCommands.primaryAction"
          )}
          secondaryAction={t(
            "main-page.exploreMore.features.slashCommands.secondaryAction"
          )}
          onPrimaryAction={setSlashCommand}
          onSecondaryAction={exploreSlashCommands}
          isNew={false}
        />
        <FeatureCard
          title={t("main-page.exploreMore.features.systemPrompts.title")}
          description={t(
            "main-page.exploreMore.features.systemPrompts.description"
          )}
          primaryAction={t(
            "main-page.exploreMore.features.systemPrompts.primaryAction"
          )}
          secondaryAction={t(
            "main-page.exploreMore.features.systemPrompts.secondaryAction"
          )}
          onPrimaryAction={setSystemPrompt}
          onSecondaryAction={managePromptVariables}
          isNew={true}
        />
      </div>
    </div>
  );
}

function FeatureCard({
  title,
  description,
  primaryAction,
  secondaryAction,
  onPrimaryAction,
  onSecondaryAction,
  isNew,
}) {
  return (
    <saf-card
      appearance="vertical"
      heading-level="2"
      image-bleed="true"
      density="inherit"
    >
      <div slot="heading">{title}</div>

      <p>{description}</p>

      <div slot="controls">
        <saf-button
          appearance="primary"
          layout="block"
          onClick={onPrimaryAction}
        >
          {primaryAction}
        </saf-button>
        {secondaryAction && (
          <saf-button
            appearance="secondary"
            layout="block"
            onClick={onSecondaryAction}
          >
            {secondaryAction}
          </saf-button>
        )}
      </div>
    </saf-card>
  );
}
