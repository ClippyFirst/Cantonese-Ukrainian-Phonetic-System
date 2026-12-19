import { transcribeCantoneseText } from "./text-converter.js";

const example = "咁啱老世要求佢等陣要開會，剩低嘅嘢我會搞掂㗎喇。";

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
}

export function mountCantoneseConverter(root = document) {
  const input = root.querySelector("#cantonese-input");
  const convert = root.querySelector("#cantonese-convert");
  const exampleButton = root.querySelector("#cantonese-example");
  const clearButton = root.querySelector("#cantonese-clear");
  const result = root.querySelector("#cantonese-results");
  const issueList = root.querySelector("#cantonese-issues");
  const issuePanel = root.querySelector("#cantonese-issues-panel");
  const table = root.querySelector("#cantonese-token-rows");
  if (!input || !convert || !result) return;

  function updateCount() {
    setText("cantonese-count", `${Array.from(input.value).length} символів`);
  }

  function render() {
    const source = input.value;
    updateCount();
    if (!source.trim()) {
      result.hidden = true;
      return;
    }

    convert.disabled = true;
    convert.textContent = "Обробляємо…";
    try {
      const converted = transcribeCantoneseText(source);
      setText("cantonese-jyutping", converted.jyutping);
      setText("cantonese-ipa", converted.ipa);
      setText("cantonese-ukrainian", converted.ukrainian);
      setText("cantonese-engine", `Рушій: ${converted.engine} · ${converted.pipeline}`);
      setText("cantonese-policy", "Основне читання ToJyutping; альтернативи — кандидати рушія, а не незалежно підтверджені еталони. Вивід розділяє склади, але не визначає лексичні межі слів.");
      setText("cantonese-results-note", "Обробку завершено");
      issueList.replaceChildren();
      for (const issue of converted.issues) {
        const item = document.createElement("li");
        item.textContent = `${issue.source}: ${issue.type}${issue.jyutping ? ` (${issue.jyutping})` : ""}`;
        issueList.append(item);
      }
      if (issuePanel) issuePanel.hidden = converted.issues.length === 0;
      table.replaceChildren();
      for (const token of converted.tokens) {
        const row = document.createElement("tr");
        const values = [
          `${token.codePointStart}:${token.codePointEnd}`,
          `${token.utf16Start}:${token.utf16End}`,
          token.source,
          token.jyutping.join(" "),
          token.candidates.slice(0, 4).join(" / "),
          token.ipa.join(" "),
          token.lexicalTones.join(" "),
          token.ukrainian.map((value) => value?.output ?? "—").join(" "),
          token.status
        ];
        for (const value of values) {
          const cell = document.createElement("td");
          cell.textContent = value;
          row.append(cell);
        }
        table.append(row);
      }
      result.hidden = false;
      result.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    } catch (error) {
      setText("cantonese-ukrainian", `Не вдалося обробити текст: ${String(error)}`);
      setText("cantonese-results-note", "Помилка обробки");
      result.hidden = false;
    } finally {
      convert.disabled = false;
      convert.textContent = "Перетворити текст";
    }
  }

  convert.addEventListener("click", render);
  input.addEventListener("input", () => {
    updateCount();
    result.hidden = true;
  });
  exampleButton?.addEventListener("click", () => {
    input.value = example;
    render();
  });
  clearButton?.addEventListener("click", () => {
    input.value = "";
    updateCount();
    result.hidden = true;
    input.focus();
  });
  root.querySelectorAll("[data-cantonese-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = root.querySelector(button.dataset.cantoneseCopy);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent ?? "");
        button.textContent = "Скопійовано";
      } catch {
        button.textContent = "Не вдалося скопіювати";
      }
    });
  });
  updateCount();
}

mountCantoneseConverter();
