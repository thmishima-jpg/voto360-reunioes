/**
 * VOTO360 - AI AGENT CONFIG - APP REUNIOES
 * INPI BRASIL - Registro de Propriedade Intelectual
 * Autor: Thiago Mishima | Data: 2026-01-28
 */

const VOTO360_REUNIOES_AI_CONFIG = {
      agent: {
                id: "voto360-reunioes-ai",
                name: "VOTO360-REUNIOES-AI",
                version: "1.0.0",
                type: "Meeting Coordinator Agent",
                author: "Thiago Mishima",
                copyright: "2026 VOTO360"
      },
      model: {
                recommended: "claude-3-5-sonnet-20241022",
                provider: "Anthropic",
                justification: "Equilibrio entre analise complexa e custo para coordenacao de reunioes"
      },
      tools: [
                "analisar_lideranca",
                "otimizar_agenda", 
                "gerar_pauta",
                "processar_resultado_reuniao",
                "calcular_impacto_territorial"
            ],
      leadership_scale: {
                1: { label: "Influencia Minima", color: "#94a3b8" },
                2: { label: "Influencia Baixa", color: "#60a5fa" },
                3: { label: "Influencia Media", color: "#fbbf24" },
                4: { label: "Influencia Alta", color: "#f97316" },
                5: { label: "Influencia Maxima", color: "#ef4444" }
      },
      engagement_types: {
                APOIO_ATIVO: { code: "AA", description: "Mobiliza ativamente" },
                APOIO_PASSIVO: { code: "AP", description: "Apoia sem mobilizar" },
                NEUTRO: { code: "NE", description: "Posicao neutra" },
                RESISTENTE: { code: "RE", description: "Resistente ao candidato" }
      },
      intellectual_property: {
                registration_type: "Software",
                registration_country: "Brasil",
                registration_office: "INPI",
                creation_date: "2026-01-28",
                author: "Thiago Mishima",
                email: "thmishima@gmail.com"
      }
};

module.exports = VOTO360_REUNIOES_AI_CONFIG;
