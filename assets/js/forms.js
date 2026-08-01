(() => {
  "use strict";

  const config = window.PED_CONFIG || {};
  const UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term"
  ];

  function getStoredJSON(key, fallback = {}) {
    try {
      return JSON.parse(sessionStorage.getItem(key) || "") || fallback;
    } catch {
      return fallback;
    }
  }

  function captureAttribution() {
    const params = new URLSearchParams(window.location.search);
    const stored = getStoredJSON("ped_attribution");

    UTM_KEYS.forEach((key) => {
      if (params.get(key)) stored[key] = params.get(key);
    });

    if (!stored.first_page) stored.first_page = window.location.href;
    if (!stored.referrer) stored.referrer = document.referrer || "acesso_direto";

    sessionStorage.setItem("ped_attribution", JSON.stringify(stored));
    return stored;
  }

  function createLeadId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return `ped-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function setStatus(form, message, type = "info") {
    const status = form.querySelector("[data-form-status]");
    if (!status) return;
    status.textContent = message;
    status.dataset.type = type;
    status.hidden = false;
  }

  function setSubmitting(form, submitting) {
    const submitButton = form.querySelector('button[type="submit"]');
    if (!submitButton) return;

    if (!submitButton.dataset.defaultLabel) {
      submitButton.dataset.defaultLabel = submitButton.textContent.trim();
    }

    submitButton.disabled = submitting;
    submitButton.textContent = submitting
      ? "Enviando..."
      : submitButton.dataset.defaultLabel;
  }

  function endpointIsConfigured() {
    return Boolean(
      config.formEndpoint &&
      !config.formEndpoint.includes("SEU_CODIGO")
    );
  }

  function formToObject(form) {
    const data = new FormData(form);
    const payload = {};

    for (const [key, value] of data.entries()) {
      if (Object.prototype.hasOwnProperty.call(payload, key)) {
        payload[key] = Array.isArray(payload[key])
          ? [...payload[key], value]
          : [payload[key], value];
      } else {
        payload[key] = value;
      }
    }

    return payload;
  }

  function enrichPayload(payload, kind) {
    const attribution = captureAttribution();

    return {
      ...payload,
      ...attribution,
      form_stage: kind,
      page_url: window.location.href,
      submitted_at: new Date().toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
      lead_id: payload.lead_id || createLeadId()
    };
  }

  async function sendPayload(payload) {
    if (config.demoMode) {
      const demoSubmissions = getStoredJSON("ped_demo_submissions", []);
      demoSubmissions.push(payload);
      sessionStorage.setItem(
        "ped_demo_submissions",
        JSON.stringify(demoSubmissions)
      );
      return { ok: true, demo: true };
    }

    if (!endpointIsConfigured()) {
      throw new Error(
        "O endpoint do formulário ainda não foi configurado em assets/js/config.js."
      );
    }

    const response = await fetch(config.formEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      let message = "Não foi possível enviar o formulário.";
      try {
        const body = await response.json();
        if (body && Array.isArray(body.errors)) {
          message = body.errors.map((item) => item.message).join(" ");
        }
      } catch {
        // Mantém mensagem padrão.
      }
      throw new Error(message);
    }

    return { ok: true, demo: false };
  }

  function redirectTo(path, leadId) {
    const destination = new URL(path || "/", window.location.origin);
    if (leadId) destination.searchParams.set("lead_id", leadId);
    window.location.assign(destination.toString());
  }

  function saveLead(payload) {
    const lead = {
      lead_id: payload.lead_id,
      name: payload.name || "",
      email: payload.email || "",
      profile: payload.profile || ""
    };
    sessionStorage.setItem("ped_lead", JSON.stringify(lead));
  }

  function prefillQuestionnaire() {
    const form = document.querySelector('[data-form-kind="questionnaire"]');
    if (!form) return;

    const lead = getStoredJSON("ped_lead");
    const params = new URLSearchParams(window.location.search);

    const values = {
      lead_id: params.get("lead_id") || lead.lead_id || createLeadId(),
      name: lead.name || "",
      email: lead.email || "",
      profile: lead.profile || ""
    };

    Object.entries(values).forEach(([name, value]) => {
      const field = form.elements.namedItem(name);
      if (field && !field.value) field.value = value;
    });

    const greeting = document.querySelector("[data-questionnaire-greeting]");
    if (greeting && values.name) {
      const firstName = values.name.trim().split(/\s+/)[0];
      greeting.textContent =
        `${firstName}, agora queremos conhecer um pouco melhor sua rotina de organização e cuidado.`;
    }
  }

  function clearControl(control) {
    if (control instanceof HTMLInputElement) {
      if (control.type === "checkbox" || control.type === "radio") {
        control.checked = false;
      } else if (control.type !== "hidden") {
        control.value = "";
      }
    } else if (control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement) {
      control.value = "";
    }
    control.setCustomValidity?.("");
  }

  function setContainerEnabled(container, enabled, { clear = true } = {}) {
    container.hidden = !enabled;
    container.querySelectorAll("input, select, textarea, button").forEach((control) => {
      if (!enabled && clear) clearControl(control);
      control.disabled = !enabled;
    });
  }

  function updateRevealField(trigger) {
    const targetId = trigger.dataset.reveals;
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (!target) return;

    const visible = trigger.checked && !trigger.disabled;
    setContainerEnabled(target, visible);
    const field = target.querySelector("input, select, textarea");
    if (field) field.required = visible;
  }

  function updateAllRevealFields() {
    document.querySelectorAll("[data-reveals]").forEach(updateRevealField);
  }

  function bindRevealFields() {
    document.querySelectorAll("[data-reveals]").forEach((trigger) => {
      trigger.addEventListener("change", () => updateRevealField(trigger));
    });
    updateAllRevealFields();
  }

  function validateRequiredCheckboxGroup(group) {
    const boxes = [...group.querySelectorAll('input[type="checkbox"]')]
      .filter((item) => !item.disabled);
    if (!boxes.length) return true;

    const valid = boxes.some((item) => item.checked);
    boxes[0].setCustomValidity(valid ? "" : "Selecione pelo menos uma opção.");
    return valid;
  }

  function bindRequiredCheckboxGroups() {
    document.querySelectorAll("[data-required-check-group]").forEach((group) => {
      group.querySelectorAll('input[type="checkbox"]').forEach((box) => {
        box.addEventListener("change", () => validateRequiredCheckboxGroup(group));
      });
      validateRequiredCheckboxGroup(group);
    });
  }

  function updateCheckboxLimit(group) {
    const max = Number(group.dataset.maxChecks || 0);
    if (!max) return;

    const checkboxes = [...group.querySelectorAll('input[type="checkbox"]')];
    const enabled = checkboxes.filter((item) => !item.closest("[hidden]") && !item.dataset.parentDisabled);
    const checked = enabled.filter((item) => item.checked);

    enabled.forEach((item) => {
      item.disabled = checked.length >= max && !item.checked;
    });

    const counter = group.querySelector("[data-check-counter]");
    if (counter) {
      counter.textContent = `${checked.length} de ${max} selecionadas`;
    }
  }

  function bindCheckboxLimits() {
    document.querySelectorAll("[data-max-checks]").forEach((group) => {
      group.querySelectorAll('input[type="checkbox"]').forEach((item) => {
        item.addEventListener("change", () => updateCheckboxLimit(group));
      });
      updateCheckboxLimit(group);
    });
  }

  function bindExclusiveGroups() {
    document.querySelectorAll("[data-exclusive-group]").forEach((group) => {
      const boxes = [...group.querySelectorAll('input[type="checkbox"]')];
      boxes.forEach((box) => {
        box.addEventListener("change", () => {
          if (!box.checked) return;
          if (box.hasAttribute("data-exclusive")) {
            boxes.forEach((other) => {
              if (other !== box) other.checked = false;
            });
          } else {
            boxes.filter((other) => other.hasAttribute("data-exclusive"))
              .forEach((exclusive) => { exclusive.checked = false; });
          }
          updateAllRevealFields();
          validateRequiredCheckboxGroup(group);
          document.dispatchEvent(new CustomEvent("ped:exclusive-change", { detail: { group } }));
        });
      });
    });
  }

  function getPainChoices() {
    const boxes = [...document.querySelectorAll('input[name="pain_experiences"]:checked')]
      .filter((box) => !box.hasAttribute("data-exclusive"));

    return boxes.map((box) => ({
      value: box.value,
      label: box.value === "Outra situação"
        ? (document.querySelector('[name="pain_other_text"]')?.value.trim()
          ? `Outra situação: ${document.querySelector('[name="pain_other_text"]').value.trim()}`
          : "Outra situação")
        : box.closest("label")?.querySelector("span")?.textContent.trim() || box.value
    }));
  }

  function renderRankOptions() {
    const block = document.querySelector("[data-ranking-block]");
    if (!block) return;
    const selects = [...block.querySelectorAll("[data-rank-select]")];
    const choices = getPainChoices();
    const shouldShow = choices.length > 0;

    if (!shouldShow) {
      setContainerEnabled(block, false);
      updateImpactBlock();
      return;
    }

    block.hidden = false;
    selects.forEach((select, index) => {
      select.disabled = false;
      const previous = select.value;
      select.replaceChildren(new Option("Selecione", ""));
      choices.forEach((choice) => select.add(new Option(choice.label, choice.value)));
      if (choices.some((choice) => choice.value === previous)) select.value = previous;
      select.required = index === 0;
    });

    const selected = selects.map((select) => select.value).filter(Boolean);
    selects.forEach((select) => {
      [...select.options].forEach((option) => {
        option.disabled = Boolean(
          option.value && option.value !== select.value && selected.includes(option.value)
        );
      });
    });

    updateImpactBlock();
  }

  function updateImpactBlock() {
    const block = document.querySelector("[data-impact-block]");
    const rankOne = document.querySelector('[name="pain_rank_1"]');
    if (!block || !rankOne) return;

    const show = Boolean(rankOne.value && !rankOne.disabled);
    setContainerEnabled(block, show);
    const radios = [...block.querySelectorAll('input[name="pain_impact"]')];
    radios.forEach((radio, index) => {
      radio.required = show && index === 0;
    });
  }

  function bindPainRanking() {
    document.querySelectorAll('input[name="pain_experiences"]').forEach((box) => {
      box.addEventListener("change", renderRankOptions);
    });
    document.querySelector('[name="pain_other_text"]')?.addEventListener("input", renderRankOptions);
    document.querySelectorAll("[data-rank-select]").forEach((select) => {
      select.addEventListener("change", renderRankOptions);
    });
    document.addEventListener("ped:exclusive-change", (event) => {
      if (event.detail.group.querySelector('[name="pain_experiences"]')) renderRankOptions();
    });
    renderRankOptions();
  }

  function updateAdoptionBarriers() {
    const selected = document.querySelector('input[name="would_use"]:checked')?.value;
    const block = document.querySelector("[data-adoption-barriers]");
    if (!block) return;

    const show = selected === "Talvez" || selected === "Não";
    setContainerEnabled(block, show);

    block.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.dataset.parentDisabled = show ? "" : "true";
    });

    updateAllRevealFields();
    updateCheckboxLimit(block);
    if (show) validateRequiredCheckboxGroup(block);
  }

  function bindAdoptionBarriers() {
    document.querySelectorAll('input[name="would_use"]').forEach((radio) => {
      radio.addEventListener("change", updateAdoptionBarriers);
    });
    updateAdoptionBarriers();
  }

  function bindCharacterCounter() {
    const textarea = document.querySelector('textarea[name="comments"]');
    const counter = document.querySelector("[data-character-count]");
    if (!textarea || !counter) return;
    const update = () => { counter.textContent = String(textarea.value.length); };
    textarea.addEventListener("input", update);
    update();
  }

  function validateDynamicForm(form) {
    let valid = true;
    form.querySelectorAll("[data-required-check-group]").forEach((group) => {
      if (!group.hidden && !validateRequiredCheckboxGroup(group)) valid = false;
    });

    const rankOne = form.querySelector('[name="pain_rank_1"]');
    if (rankOne && !rankOne.disabled) {
      rankOne.required = true;
    }

    return valid && form.checkValidity();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!validateDynamicForm(form)) {
      form.reportValidity();
      const invalid = form.querySelector(":invalid");
      invalid?.closest(".question-block, .field")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const kind = form.dataset.formKind || "generic";
    setSubmitting(form, true);
    setStatus(form, "Enviando suas informações...", "info");

    try {
      const rawPayload = formToObject(form);
      const payload = enrichPayload(rawPayload, kind);
      const result = await sendPayload(payload);

      if (kind === "waitlist") {
        saveLead(payload);
        setStatus(
          form,
          result.demo
            ? "Fluxo de demonstração concluído. Abrindo o questionário..."
            : "Cadastro realizado. Abrindo o questionário...",
          "success"
        );
        setTimeout(
          () => redirectTo(config.questionnairePath, payload.lead_id),
          500
        );
        return;
      }

      if (kind === "questionnaire") {
        setStatus(
          form,
          result.demo
            ? "Fluxo de demonstração concluído. Obrigado!"
            : "Pesquisa enviada. Obrigado por participar!",
          "success"
        );
        setTimeout(
          () => redirectTo(config.thankYouPath, payload.lead_id),
          500
        );
        return;
      }

      setStatus(form, "Informações enviadas com sucesso.", "success");
      form.reset();
    } catch (error) {
      setStatus(
        form,
        error instanceof Error
          ? error.message
          : "Ocorreu um erro inesperado. Tente novamente.",
        "error"
      );
    } finally {
      setSubmitting(form, false);
    }
  }

  captureAttribution();
  prefillQuestionnaire();
  bindRevealFields();
  bindExclusiveGroups();
  bindCheckboxLimits();
  bindRequiredCheckboxGroups();
  bindPainRanking();
  bindAdoptionBarriers();
  bindCharacterCounter();

  document.querySelectorAll("[data-form-kind]").forEach((form) => {
    form.addEventListener("submit", handleSubmit);
  });

  if (config.demoMode) {
    document.querySelectorAll("[data-demo-notice]").forEach((notice) => {
      notice.hidden = false;
    });
  }
})();
