export async function fetchContratos() {
  try {
    const response = await fetch("http://localhost:3000/contratos");
    if (!response.ok) throw new Error("Erro na resposta");

    return await response.json();
  } catch (e) {
    console.warn("API indisponível, usando mock.");
    return null;
  }
}

export async function salvarContratoAPI(contrato) {
  try {
    const response = await fetch("http://localhost:3000/contratos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contrato),
    });

    if (!response.ok) throw new Error("Erro ao salvar contrato");

    return await response.json();
  } catch (e) {
    console.warn("Não foi possível salvar na API, salvando localmente.");
    return null;
  }
}
