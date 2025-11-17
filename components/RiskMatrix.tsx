const RISK_MATRIX = [
  {
    area: "Feed & inventário",
    impact: "Suspensão total de produtos e perda de histórico de anúncios.",
    detection: "Erros recorrentes em diagnósticos e discrepâncias de preço.",
    mitigation:
      "Criar rotina de reconciliação diária usando scripts de feed e alertas no Merchant Center."
  },
  {
    area: "Políticas e transparência",
    impact: "Bloqueio de conta por violação grave de deturpação.",
    detection: "Políticas sem data de atualização, ausência de dados legais.",
    mitigation:
      "Checklist semanal envolvendo jurídico e atendimento, com revisão registrada em ata."
  },
  {
    area: "Reputação externa",
    impact: "Escalonamento manual pelos revisores, aumentando tempo de análise.",
    detection: "Volume elevado de reclamações públicas sem resposta.",
    mitigation:
      "Implementar playbook de resposta em até 24h e registrar protocolos para anexar na apelação."
  },
  {
    area: "Tags e rastreamento",
    impact: "Detecção de manipulação de conversões e inconsistência de dados.",
    detection: "Eventos duplicados ou valores alterados via scripts.",
    mitigation:
      "Auditar implementações a cada sprint e validar com Tag Assistant/Mode de pré-visualização."
  }
];

export function RiskMatrix() {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr className="text-left text-sm font-semibold uppercase tracking-wide text-gray-600">
            <th className="px-6 py-4">Área crítica</th>
            <th className="px-6 py-4">Impacto</th>
            <th className="px-6 py-4">Sinais de risco</th>
            <th className="px-6 py-4">Plano de mitigação</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {RISK_MATRIX.map((row) => (
            <tr key={row.area} className="text-sm text-gray-700">
              <td className="px-6 py-4 font-semibold text-gray-900">
                {row.area}
              </td>
              <td className="px-6 py-4">{row.impact}</td>
              <td className="px-6 py-4">{row.detection}</td>
              <td className="px-6 py-4">{row.mitigation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
