import { useCallback, useEffect, useRef, useState, type InputEvent } from 'react';
import 'mathlive';
import 'mathlive/static.css';
import type { MathfieldElement } from 'mathlive';
import './App.css';
import { SNIPPET_GROUPS } from './snippets';
import { copyForWordFromLatex, copyPlainText } from './clipboardWord';

const LS_KEY = 'engineering-math-editor-latex';

function useDebouncedCallback(fn: (value: string) => void, delayMs: number) {
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  return useCallback(
    (value: string) => {
      window.clearTimeout(t.current);
      t.current = window.setTimeout(() => fn(value), delayMs);
    },
    [fn, delayMs],
  );
}

export default function App() {
  const mfRef = useRef<MathfieldElement | null>(null);
  const [latex, setLatex] = useState('');
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const persist = useDebouncedCallback((value: string) => {
    try {
      localStorage.setItem(LS_KEY, value);
    } catch {
      /* 存储配额或隐私模式 */
    }
  }, 400);

  useEffect(() => {
    const mf = mfRef.current;
    if (!mf) return;
    let saved = '';
    try {
      saved = localStorage.getItem(LS_KEY) ?? '';
    } catch {
      /* ignore */
    }
    if (saved) {
      mf.value = saved;
      setLatex(saved);
    }
  }, []);

  const showStatus = (kind: 'ok' | 'err', text: string) => {
    setStatus({ kind, text });
    window.setTimeout(() => setStatus(null), 4500);
  };

  const handleInput = (ev: InputEvent<MathfieldElement>) => {
    const mf = ev.currentTarget;
    const v = mf.value;
    setLatex(v);
    persist(v);
  };

  const insertSnippet = (snippetLatex: string) => {
    const mf = mfRef.current;
    if (!mf) return;
    mf.insert(snippetLatex, { insertionMode: 'replaceSelection' });
    mf.focus();
    setLatex(mf.value);
    persist(mf.value);
  };

  const handleCopyWord = async () => {
    setBusy(true);
    try {
      await copyForWordFromLatex(latex, mfRef.current);
      showStatus(
        'ok',
        '已复制：HTML(MathML) + 纯 LaTeX。在 Word 中直接粘贴（Ctrl+V），若未识别为公式可改用「仅 LaTeX」。',
      );
    } catch (e) {
      try {
        await copyPlainText(latex);
        showStatus(
          'ok',
          '富文本剪贴板不可用，已改为仅复制 LaTeX。请在 Word 中插入公式并切换到 LaTeX 模式后粘贴。',
        );
      } catch (e2) {
        const msg = e instanceof Error ? e.message : String(e);
        const msg2 = e2 instanceof Error ? e2.message : String(e2);
        showStatus('err', `复制失败：${msg}；降级 LaTeX 仍失败：${msg2}。请确认使用 https 或 localhost，并允许剪贴板权限。`);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleCopyLatex = async () => {
    setBusy(true);
    try {
      await copyPlainText(latex);
      showStatus('ok', '已复制纯 LaTeX。在 Word 插入公式后切换到 LaTeX 模式粘贴。');
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      showStatus('err', `复制失败：${msg}`);
    } finally {
      setBusy(false);
    }
  };

  const toggleKeyboard = () => {
    const mf = mfRef.current;
    if (!mf) return;
    mf.executeCommand('toggleVirtualKeyboard');
    mf.focus();
  };

  const clearEditor = () => {
    const mf = mfRef.current;
    if (!mf) return;
    mf.value = '';
    setLatex('');
    persist('');
    mf.focus();
  };

  return (
    <div className="app">
      <h1>工科数学分析公式编辑器</h1>
      <p className="subtitle">
        使用 MathLive 编辑；快捷插入重积分与坐标变换模板；复制到 Word 时优先使用 MathML（与纯文本 LaTeX 双格式）。
      </p>

      <section className="panel">
        <h2>编辑区</h2>
        <div className="toolbar">
          <button type="button" onClick={toggleKeyboard}>
            数学键盘
          </button>
          <button type="button" onClick={clearEditor}>
            清空
          </button>
        </div>
        <math-field ref={mfRef} onInput={handleInput} math-virtual-keyboard-policy="manual" />
        <div className="actions">
          <button type="button" className="primary" disabled={busy || !latex.trim()} onClick={handleCopyWord}>
            复制（Word / MathML）
          </button>
          <button type="button" className="secondary" disabled={busy || !latex.trim()} onClick={handleCopyLatex}>
            复制纯 LaTeX
          </button>
        </div>
        <div className={`status ${status?.kind === 'ok' ? 'ok' : ''} ${status?.kind === 'err' ? 'err' : ''}`}>
          {status?.text ?? ''}
        </div>
        <details className="latex-preview">
          <summary>当前 LaTeX</summary>
          {latex || '（空）'}
        </details>
      </section>

      <section className="panel">
        <h2>快捷片段（点击插入到光标处）</h2>
        {SNIPPET_GROUPS.map((g) => (
          <div className="snippet-group" key={g.title}>
            <h3>{g.title}</h3>
            <div className="toolbar">
              {g.items.map((s) => (
                <button
                  key={`${g.title}-${s.label}`}
                  type="button"
                  title={s.latex}
                  onClick={() => insertSnippet(s.latex)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
