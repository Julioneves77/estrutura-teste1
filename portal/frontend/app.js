/**
 * =========================================
 * PORTAL – APP PRINCIPAL
 * Envio de lead para SR Backend API
 * =========================================
 */

/**
 * ===============================
 * Configurações globais
 * ===============================
 */
const API_BASE_URL = "https://sr-backend-api.onrender.com";
const API_KEY = "SR_API_KEY_PROD_9fA72x";

/**
 * ===============================
 * Inicialização
 * ===============================
 */
document.addEventListener("DOMContentLoaded", () => {
  initFormWizard();
});

/**
 * ===============================
 * Wizard / Formulário
 * ===============================
 */
function initFormWizard() {
  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const payload = collectFormData(form);

      if (!payload) {
        alert("Preencha todos os campos obrigatórios.");
        return;
      }

      // Enviar para a API (Render)
      try {
        const response = await fetch(`${API_BASE_URL}/api/tickets`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": API_KEY
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok || !data.success) {
          console.error("Erro ao criar ticket:", data);
          alert("Houve um erro ao registrar sua solicitação. Tente novamente.");
          return;
        }

        // Guardar ID/código do ticket para uso posterior (se quiser)
        if (data.ticket) {
          if (data.ticket.id) localStorage.setItem("ticket_id", String(data.ticket.id));
          if (data.ticket.codigo) localStorage.setItem("ticket_codigo", String(data.ticket.codigo));
        }

        // Redirecionar para a página de pagamento
        window.location.href = "pagamento-pix.html";
      } catch (error) {
        console.error("Erro de rede ao criar ticket:", error);
        alert("Não foi possível registrar sua solicitação. Verifique sua conexão e tente novamente.");
      }
    });
  });
}

/**
 * ===============================
 * Coleta de dados do formulário
 * ===============================
 */
function collectFormData(form) {
  const data = {};
  let valido = true;

  const inputs = form.querySelectorAll("input, select, textarea");

  inputs.forEach((input) => {
    const name = input.name || input.id;

    if (!name) return;

    if (input.hasAttribute("required") && !input.value.trim()) {
      valido = false;
    }

    data[name] = input.value.trim();
  });

  if (!valido) return null;

  // Metadados extras
  data._meta = {
    origem: "portal",
    url: window.location.href,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent
  };

  return data;
}
