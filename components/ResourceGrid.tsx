const RESOURCES = [
  {
    name: "Política de Deturpação de Conteúdo",
    type: "Documentação oficial",
    description:
      "Diretrizes do Google Merchant Center sobre representações enganosas, com exemplos do que é permitido ou não.",
    url: "https://support.google.com/merchants/answer/6150127"
  },
  {
    name: "Checklist para sites confiáveis",
    type: "Guia técnico",
    description:
      "Lista recomendada pelo Google para demonstrar transparência, incluindo elementos obrigatórios em páginas institucionais.",
    url: "https://support.google.com/merchants/answer/9694884"
  },
  {
    name: "Canal de suporte Merchant Center",
    type: "Canal oficial",
    description:
      "Acesso direto ao suporte do Merchant Center para lojistas com políticas atualizadas e histórico de correções.",
    url: "https://support.google.com/merchants/gethelp"
  },
  {
    name: "Modelo de apelação vencedora",
    type: "Template consultivo",
    description:
      "Estrutura narrativa focada em causa raiz, ações preventivas e garantias de governança, pronta para personalizar.",
    url: "https://docs.google.com/document/d/1sNwWkTemplate"
  }
];

export function ResourceGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {RESOURCES.map((resource) => (
        <article
          key={resource.name}
          className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <span className="text-xs font-medium uppercase tracking-wide text-brand-dark">
            {resource.type}
          </span>
          <h3 className="text-lg font-semibold text-gray-900">
            {resource.name}
          </h3>
          <p className="text-sm text-gray-600">{resource.description}</p>
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto text-sm font-semibold text-brand hover:text-brand-dark"
          >
            Abrir recurso →
          </a>
        </article>
      ))}
    </div>
  );
}
