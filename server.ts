import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "orders.json");

app.use(express.json());

// Initialize Gemini SDK with User-Agent and key
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Status: Gemini client initialized successfully.");
  } else {
    console.log("Status: Warning - GEMINI_API_KEY not configured or has placeholder value.");
  }
} catch (err) {
  console.error("Error setting up Gemini Client:", err);
}

// Initial Mock Orders to pre-populate DB if it doesn't exist
const INITIAL_ORDERS = [
  {
    id: "SIG-2026-4831",
    createdAt: "2026-06-01T10:00:00Z",
    type: "auto_concierge",
    status: "in_progress",
    clientName: "Rui Tembe",
    clientPhone: "+258 84 123 4567",
    clientEmail: "rui.tembe@empresa.co.mz",
    clientCity: "Maputo",
    clientType: "empresa",
    vehicleMake: "Toyota",
    vehicleModel: "Hilux D4D",
    vehicleYear: "2021",
    vehicleMileage: "82,000 km",
    issueDescription: "Revisão periódica dos 80k e ruído metálico na suspensão dianteira esquerda ao passar por lombadas.",
    canCirculate: true,
    urgency: "media",
    preferredService: "reparacao_e_revisao",
    adminNotes: "Contactado o Rui. Viatura será recolhida pela nossa equipa de valet na quinta-feira de manhã para diagnóstico técnico preliminar com a oficina parceira de confiança.",
    aiPriority: "medium",
    aiAnalysis: {
      guidance: "Agendar recolha de valet. Trata-se de uma Hilux, viatura com excelente disponibilidade de peças regionais. Monitorar relatórios de desgaste de pastilhas de travão e folga nas rótulas ou braços de suspensão devido ao ruído metálico reportado.",
      recommendedPartners: ["Oficina Mecânica Especializada Toyota", "Distribuidor Suspensões Maputo"],
      operationalComplexity: "media",
      procurementSources: ["Disponível localmente em Maputo", "Opção de importação expressa de Joanesburgo para menor custo se as peças originais forem retidas"],
      estimatedTime: "2-3 dias úteis",
      suggestedAction: "Revisar braços de comando de suspensão e casquilhos. Emitir cotação detalhada ao cliente."
    }
  },
  {
    id: "SIG-2026-8842",
    createdAt: "2026-06-01T14:30:00Z",
    type: "procurement",
    status: "pending",
    clientName: "Helen Carter",
    clientPhone: "+258 87 999 1010",
    clientEmail: "h.carter@savetheanimals.org",
    clientCity: "Beira",
    clientType: "ong",
    company: "Save the Animals Mozambique",
    productDescription: "3 Unidades de Geradores Inversores Silenciosos de 5kVA, de preferência marca Honda ou Kipor, com kit de arranque elétrico incorporado.",
    quantity: "3 unidades",
    preferredCountry: "Internacional",
    desiredDeadline: "Até 15 de Junho",
    estimatedBudget: "4.500 USD",
    observations: "Necessário transporte terrestre seguro através de parceiros internacionais até ao nosso escritório de campo na Beira, com tratamento total de fronteiras.",
    aiPriority: "high",
    aiAnalysis: {
      guidance: "Aquisição internacional com urgência média-alta. Requer contacto célere com distribuidores oficiais de geradores no estrangeiro para cotação direta e negociação de volume (3 unidades). Operação de desalfandegamento requer acompanhamento aduaneiro específico.",
      recommendedPartners: ["Distribuidor Internacional Autorizado", "Transitário de Carga Maputo-Beira", "Despachante Aduaneiro Licenciado"],
      operationalComplexity: "alta",
      procurementSources: ["Parceiros internacionais para geradores originais com melhor custo", "Armazém fronteiriço para consolidação"],
      estimatedTime: "7-10 dias corridos",
      suggestedAction: "Obter tarifa de transporte rodoviário pesado LTL e fazer cotação FOB Joanesburgo."
    }
  },
  {
    id: "SIG-2026-2101",
    createdAt: "2026-06-02T08:15:00Z",
    type: "property_mgmt",
    status: "analyzing",
    clientName: "Marta Chauque",
    clientPhone: "+258 82 222 3333",
    clientEmail: "marta@chauqueassociados.co.mz",
    clientCity: "Matola",
    clientType: "empresa",
    interestType: "empresa_tudo_em_um",
    preferredLocation: "Bairro do Triunfo, Maputo",
    spaceType: "Escritório Comercial com salas climatizadas",
    numberOfPeople: "8-12 colaboradores",
    requiredServices: ["limpeza", "seguranca", "internet", "água", "energia"],
    occupationPeriod: "Contrato de 12 meses renováveis",
    observations: "A nossa empresa quer focar-se apenas na advocacia. A SIG deve gerir os pagamentos de eletricidade, internet dedicada, segurança técnica armada e manutenção do ar-condicionado. Solução integral.",
    aiPriority: "medium",
    aiAnalysis: {
      guidance: "Proposta operacional global 'Tudo-Em-Um'. Identificar espaços de parceiros imobiliários de elite no Bairro do Triunfo ou Sommerschield. Integrar num único contrato a lavandaria/limpeza profissional, vigilância monitorada ativa e internet estável via fibra óptica.",
      recommendedPartners: ["Empresa de Segurança Especializada", "Prestador de Limpeza Corporativa", "Comerciais de Provedores de Fibra Sócio-SIG"],
      operationalComplexity: "media",
      procurementSources: ["Serviços e materiais sob coordenação em Maputo"],
      estimatedTime: "5-7 dias para fecho de memorando",
      suggestedAction: "Propor uma reunião no Business Hub da SIG para definir o acordo operacional mensal básico e apresentar imóveis pré-selecionados."
    }
  }
];

// Helper to load current orders from DB
function loadOrders() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_ORDERS, null, 2), "utf8");
      return INITIAL_ORDERS;
    }
    const rawData = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(rawData);
  } catch (err) {
    console.error("Failed to read orders database. Returning default list.", err);
    return INITIAL_ORDERS;
  }
}

// Helper to save orders to DB
function saveOrders(orders: any[]) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(orders, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to save orders to database:", err);
  }
}

// ------------------- API ROUTES -------------------

// 1. Get all orders
app.get("/api/orders", (req, res) => {
  const orders = loadOrders();
  res.json(orders);
});

// 2. Create new submisson & invoke Gemini intelligence
app.post("/api/orders", async (req, res) => {
  try {
    const orders = loadOrders();
    const newOrderBody = req.body;

    // Build unique ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `SIG-2026-${randomSuffix}`;

    const newOrder = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: "pending",
      ...newOrderBody,
    };

    // Analyze using Gemini if available, else compile standard smart response based on type
    let analysisResult = null;

    if (ai) {
      try {
        console.log(`Analyzing order ${orderId} via Gemini API...`);
        const typeLabel = newOrder.type === "auto_concierge" ? "Auto Concierge (Viatura)" :
                          newOrder.type === "procurement" ? "Procurement (Compras e Logística)" :
                          newOrder.type === "property_mgmt" ? "Gestão de Imóveis e Espaços" :
                          newOrder.type === "business_hub" ? "Reserva de Hub e Escritórios" : "Contacto Geral";

        const systemInstruction = 
          "You are an expert Chief Operating Officer and Logistician for SIG, SA, a premier operative services facilitation company in Mozambique. " +
          "Your job is to analyze client requests and generate structural, professional guidance for SIG's operations team to execute. " +
          "You must output ONLY a valid JSON object matching the requested schema. Use Portuguese language. Be specific to the Mozambique and international supply market contexts (Maputo, Beira route, international transit, etc.) where applicable.";

        const prompt = `
          Analyze this client request and determine logistical strategy.
          
          Client: ${newOrder.clientName} (${newOrder.clientType})
          City/Location: ${newOrder.clientCity}
          Request Category: ${typeLabel}
          
          Request Details:
          ${JSON.stringify(newOrderBody, null, 2)}
          
          Generate a logistics strategy as JSON containing exactly these keys:
          - "guidance" (string, max 400 characters, explaining the internal action plan to handle this specific client problem)
          - "recommendedPartners" (array of strings, listing the names/types of services SIG partners we must contact - e.g. "Oficinas Mecânicas Toyota", "Seguradoras", "Agência de Despachantes")
          - "operationalComplexity" (string, either "baixa", "media", or "alta")
          - "procurementSources" (array of strings, e.g. ["Manica, Moçambique", "Randburg, África do Sul"])
          - "estimatedTime" (string, estimated resolution time window, e.g., "3-5 dias úteis")
          - "suggestedAction" (string, immediate first action step for SIG customer manager, e.g., "Ligar para o fornecedor")
        `;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                guidance: { type: Type.STRING },
                recommendedPartners: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                operationalComplexity: { type: Type.STRING },
                procurementSources: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                estimatedTime: { type: Type.STRING },
                suggestedAction: { type: Type.STRING }
              },
              required: ["guidance", "recommendedPartners", "operationalComplexity", "procurementSources", "estimatedTime", "suggestedAction"]
            }
          }
        });

        const textResponse = response.text?.trim() || "";
        analysisResult = JSON.parse(textResponse);
        console.log(`Gemini operational analysis successful for ${orderId}:`, analysisResult);
      } catch (gemIniErr) {
        console.error("Gemini analysis error, fallback applied:", gemIniErr);
      }
    }

    // Default Fallback analysis if Gemini is not initialized or fails
    if (!analysisResult) {
      analysisResult = getFallbackAnalysis(newOrder.type, newOrderBody);
    }

    newOrder.aiAnalysis = analysisResult;
    newOrder.aiPriority = analysisResult.operationalComplexity === "alta" ? "high" : 
                           analysisResult.operationalComplexity === "media" ? "medium" : "low";

    orders.unshift(newOrder); // Add to the top
    saveOrders(orders);

    res.status(201).json({
      success: true,
      message: "Pedido de contacto e facilitação submetido com sucesso à SIG.",
      orderId: orderId,
      order: newOrder
    });
  } catch (err: any) {
    console.error("Error creating order:", err);
    res.status(500).json({ error: "Erro interno no servidor ao processar o seu pedido." });
  }
});

// 3. Update status/adminNotes of an order
app.post("/api/orders/:id/status", (req, res) => {
  const { id } = req.params;
  const { status, adminNotes } = req.body;

  const orders = loadOrders();
  const orderIndex = orders.findIndex((o: any) => o.id === id);

  if (orderIndex === -1) {
    return res.status(404).json({ error: "Pedido não encontrado." });
  }

  if (status) orders[orderIndex].status = status;
  if (adminNotes !== undefined) orders[orderIndex].adminNotes = adminNotes;

  saveOrders(orders);
  res.json({ success: true, order: orders[orderIndex] });
});

// 4. Force AI Re-Analysis
app.post("/api/orders/:id/ai-analyze", async (req, res) => {
  const { id } = req.params;
  const orders = loadOrders();
  const orderIndex = orders.findIndex((o: any) => o.id === id);

  if (orderIndex === -1) {
    return res.status(404).json({ error: "Pedido não encontrado." });
  }

  const order = orders[orderIndex];

  if (!ai) {
    return res.status(400).json({ error: "O motor de Inteligência Artificial Gemini não está configurado." });
  }

  try {
    const systemInstruction = 
      "You are the expert Executive Sourcing Analyst for SIG, SA. Structure a logistical and operational solution for the team. Portuguese language.";

    const prompt = `
      Create a detailed strategic plan for client request ID ${order.id}.
      Details: ${JSON.stringify(order, null, 2)}
      
      Output JSON strictly with:
      - "guidance" (string)
      - "recommendedPartners" (array of strings)
      - "operationalComplexity" ("baixa" | "media" | "alta")
      - "procurementSources" (array of strings)
      - "estimatedTime" (string)
      - "suggestedAction" (string)
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            guidance: { type: Type.STRING },
            recommendedPartners: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            operationalComplexity: { type: Type.STRING },
            procurementSources: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            estimatedTime: { type: Type.STRING },
            suggestedAction: { type: Type.STRING }
          },
          required: ["guidance", "recommendedPartners", "operationalComplexity", "procurementSources", "estimatedTime", "suggestedAction"]
        }
      }
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    order.aiAnalysis = parsed;
    order.aiPriority = parsed.operationalComplexity === "alta" ? "high" : 
                       parsed.operationalComplexity === "media" ? "medium" : "low";

    orders[orderIndex] = order;
    saveOrders(orders);

    res.json({ success: true, order });
  } catch (error: any) {
    console.error("AI Re-evaluation failed:", error);
    res.status(500).json({ error: "Falha ao gerar nova análise de IA: " + error.message });
  }
});

// Fallback logic for client orders analysis when Gemini isn't accessible
function getFallbackAnalysis(type: string, body: any) {
  switch (type) {
    case "auto_concierge":
      return {
        guidance: `Revisar viatura ${body.vehicleMake || ""} ${body.vehicleModel || ""}. Proceder com check-list de valet para recolha. Entrar em contacto com a nossa oficina credenciada parceira em Maputo para vistoria em rampa e cotação de peças.`,
        recommendedPartners: ["Oficina Mecânica Credenciada SIG-Car", "Importadores de Peças Originais"],
        operationalComplexity: body.urgency === "alta" ? "alta" : "media",
        procurementSources: ["Maputo, Moçambique", "Distribuidores e Parceiros Internacionais"],
        estimatedTime: "2-4 dias úteis",
        suggestedAction: "Ligar para o cliente para confirmar a morada exata de recolha da viatura."
      };
    case "procurement":
      return {
        guidance: `Coordenar fornecimento do produto: "${body.productDescription || "Artigos Gerais"}". Caracterizar rota terrestre Maputo - canais internacionais. Iniciar recolha de cotações em 3 distribuidores credenciados para comparação estruturada.`,
        recommendedPartners: ["Distribuidoras internacionais homologadas", "Despachante Aduaneiro", "Transportadora Logística Expresso"],
        operationalComplexity: "alta",
        procurementSources: ["Parceiros Internacionais", "Zona Industrial da Matola (Moçambique)"],
        estimatedTime: body.desiredDeadline ? `Até ${body.desiredDeadline}` : "5-8 dias úteis",
        suggestedAction: "Submeter pedido formal de cotação para o armazém central internacional."
      };
    case "property_mgmt":
      return {
        guidance: `Identificar espaço operacional no setor de "${body.preferredLocation || ""}". Acionar pacotes residenciais/comerciais 'Tudo-Em-Um' contemplando utilidades base, equipa de limpeza qualificada externa e vigilância armada.`,
        recommendedPartners: ["Parceiro de Limpeza Profissional Maputo Clã", "Agência de Segurança Vigilante-Moz", "Provedor de Telecomunicações"],
        operationalComplexity: "media",
        procurementSources: ["Serviços e parcerias em Moçambique"],
        estimatedTime: "4-6 dias de planeamento operacional",
        suggestedAction: "Verificar imóveis disponíveis em carteira no Bairro indicado."
      };
    case "business_hub":
      return {
        guidance: `Reserva no Business Hub SIG de uma "${body.spaceType || "Estação de Trabalho flexível"}". Verificar mapa de ocupação para a data ${body.requestedDate || "da Reserva"}. Preparar kit básico de acolhimento (credencial de Wi-Fi e voucher de cafeteria).`,
        recommendedPartners: ["Serviço Interno de Hospitalidade SIG"],
        operationalComplexity: "baixa",
        procurementSources: ["Sede Central da SIG"],
        estimatedTime: "Confirmação instantânea em 24h",
        suggestedAction: "Bloquear a sala indicada no calendário central corporativo."
      };
    default:
      return {
        guidance: "Pedido de contacto genérico de cliente institucional. Avaliar necessidades primárias.",
        recommendedPartners: ["Apoio operacional central SIG"],
        operationalComplexity: "baixa",
        procurementSources: ["Maputo Central"],
        estimatedTime: "24h para resposta por email",
        suggestedAction: "Disparar email introdutório institucional enviando brochure SIG corporativa."
      };
  }
}

// ------------------- VITE & STATIC HANDLING -------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Status: Development Mode detected. Booting Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Status: Production Mode detected. Serving static folder from /dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`✓ SIG Server running on port ${PORT}`);
    console.log(`  Preview live at: http://localhost:${PORT}`);
  });
}

startServer();
