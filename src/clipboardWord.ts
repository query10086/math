import Temml from 'temml';
import type { OutputFormat } from 'mathlive';

/**
 * Word 粘贴用：合法 HTML 文档内仅含 MathML，不使用 CF_HTML 头。
 * 避免部分 Word 环境把 `Version:0.9 StartHTML:…` 当作正文贴在公式前。
 * @param mathElement 完整的 `<math xmlns="...">...</math>` 字符串
 */
export function buildWordHtmlClipboard(mathElement: string): string {
  const fragment = mathElement.trim();
  return `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>${fragment}</body></html>`;
}

/** 使用 Temml 将 LaTeX 转为 MathML 字符串（通常为单个 `<math>` 根元素）。 */
export function latexToMathMlWithTemml(latex: string): string {
  return Temml.renderToString(latex, {
    xml: true,
    displayMode: true,
    throwOnError: false,
  });
}

type MathfieldLike = {
  getValue?: (format?: OutputFormat) => string;
};

export function extractMathElement(s: string): string {
  const trimmed = s.trim();
  const m = trimmed.match(/<math\b[\s\S]*?<\/math>/i);
  return m ? m[0] : trimmed;
}

/**
 * 优先使用 MathLive 导出的 MathML（与所见更一致），失败则回退 Temml。
 */
export function resolveMathMlForClipboard(
  latex: string,
  mathField: MathfieldLike | null,
): string {
  try {
    const g = mathField?.getValue;
    if (typeof g === 'function') {
      const m = g.call(mathField, 'math-ml');
      if (typeof m === 'string' && m.includes('<math')) {
        return extractMathElement(m);
      }
    }
  } catch {
    /* MathML 导出不可用时回退 */
  }
  return extractMathElement(latexToMathMlWithTemml(latex));
}

export async function copyHtmlAndPlainText(cfHtml: string, plain: string): Promise<void> {
  await navigator.clipboard.write([
    new ClipboardItem({
      'text/html': new Blob([cfHtml], { type: 'text/html' }),
      'text/plain': new Blob([plain], { type: 'text/plain;charset=utf-8' }),
    }),
  ]);
}

export async function copyPlainText(text: string): Promise<void> {
  await navigator.clipboard.writeText(text);
}

export async function copyForWordFromLatex(
  latex: string,
  mathField: MathfieldLike | null,
): Promise<void> {
  const mathMl = resolveMathMlForClipboard(latex, mathField);
  const html = buildWordHtmlClipboard(mathMl);
  await copyHtmlAndPlainText(html, latex);
}
