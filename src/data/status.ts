// Endereço do JSON público do monitor (mesmo contrato da tela de status do produto:
// schemaVersion, generatedAt, overallStatus, components[{ key, label, status, observedAt, message }]).
// Vazio = a página não está ligada a nenhum monitor e não mostra nenhuma situação.
// Para ligar: PUBLIC_STATUS_API_URL=https://... npm run build
export const STATUS_API_URL: string = import.meta.env.PUBLIC_STATUS_API_URL ?? '';
export const STATUS_ATIVO: boolean = STATUS_API_URL.length > 0;
