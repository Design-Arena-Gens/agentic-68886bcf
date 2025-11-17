import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { DiagnosticWizard } from "@/components/DiagnosticWizard";
import { ComplianceChecklist } from "@/components/ComplianceChecklist";
import { ActionTimeline } from "@/components/ActionTimeline";
import { ResourceGrid } from "@/components/ResourceGrid";
import { AppealBuilder } from "@/components/AppealBuilder";
import { RiskMatrix } from "@/components/RiskMatrix";

const PRINCIPLES = [
  {
    title: "Transparência radical",
    description:
      "Usuário consegue validar quem é a empresa, quais são as condições comerciais e como solicitar suporte em menos de três cliques."
  },
  {
    title: "Consistência total",
    description:
      "Toda informação presente nos anúncios e feeds corresponde 1:1 ao que é exibido na página de destino e no checkout."
  },
  {
    title: "Governança contínua",
    description:
      "Processos, responsáveis e indicadores monitoram recorrência de violações para evitar novas suspensões."
  }
];

export default function Page() {
  return (
    <main className="bg-gray-50">
      <Hero />

      <Section
        id="fundamentos"
        title="Os 3 pilares da aprovação consistente"
        description="A abordagem a seguir sintetiza práticas dos programas Google Partners Premier e casos reais de reativação."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((principle) => (
            <article
              key={principle.title}
              className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="diagnostico"
        title="Diagnóstico guiado de deturpação"
        description="Mapeie os sintomas presentes na sua conta e gere um plano de ação com ações comprovadas por especialistas."
      >
        <DiagnosticWizard />
      </Section>

      <Section
        id="checklist"
        title="Checklist de conformidade com evidências"
        description="Valide os elementos críticos exigidos pelo Merchant Center e prepare provas para uma apelação convincente."
      >
        <ComplianceChecklist />
      </Section>

      <Section
        id="risco"
        title="Matriz de risco para evitar reincidência"
        description="Antecipe cenários que costumam gerar novas suspensões e implemente mecanismos de prevenção."
      >
        <RiskMatrix />
      </Section>

      <Section
        id="apelacao"
        title="Construa sua apelação vencedora"
        description="Use o modelo abaixo para montar uma narrativa estruturada que demonstre domínio da causa raiz e capacidade de prevenção."
      >
        <AppealBuilder />
      </Section>

      <Section
        id="roadmap"
        title="Roadmap de reativação em 6 dias"
        description="Siga a cadência recomendada para executar correções, montar o dossiê e apresentar seu caso ao Google."
      >
        <ActionTimeline />
      </Section>

      <Section
        id="recursos"
        title="Recursos essenciais"
        description="Documentações, canais de suporte e materiais para aprofundar o domínio sobre políticas do Merchant Center."
      >
        <ResourceGrid />
      </Section>

      <footer className="bg-gray-900 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-gray-300">
          <p>
            Este hub é atualizado com insights de especialistas certificados em
            Google Merchant Center. Revise periodicamente para acessar novos
            playbooks de prevenção.
          </p>
          <p className="text-gray-500">
            © {new Date().getFullYear()} Merchant Center Expert.
          </p>
        </div>
      </footer>
    </main>
  );
}
