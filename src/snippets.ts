export type Snippet = { label: string; latex: string };

export type SnippetGroup = { title: string; items: Snippet[] };

export const SNIPPET_GROUPS: SnippetGroup[] = [
  {
    title: '积分与微元',
    items: [
      { label: '定积分', latex: '\\int_{a}^{b} f(x)\\,\\mathrm{d}x' },
      { label: '二重积分', latex: '\\iint_{D} f(x,y)\\,\\mathrm{d}x\\mathrm{d}y' },
      { label: '三重积分', latex: '\\iiint_{\\Omega} f(x,y,z)\\,\\mathrm{d}x\\mathrm{d}y\\mathrm{d}z' },
      { label: '第一型曲线', latex: '\\int_{L} f(x,y)\\,\\mathrm{d}s' },
      { label: '第二型曲线', latex: '\\int_{L} P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y' },
      { label: '第一型曲面', latex: '\\iint_{\\Sigma} f(x,y,z)\\,\\mathrm{d}S' },
      { label: '第二型曲面', latex: '\\iint_{\\Sigma} P\\,\\mathrm{d}y\\mathrm{d}z+Q\\,\\mathrm{d}z\\mathrm{d}x+R\\,\\mathrm{d}x\\mathrm{d}y' },
      { label: '闭合曲线积分', latex: '\\oint_{L} \\vec{F}\\cdot\\mathrm{d}\\vec{r}' },
      { label: '闭合曲面积分', latex: '\\oiint_{\\Sigma} \\vec{F}\\cdot\\mathrm{d}\\vec{S}' },
      { label: '体积元 dV', latex: '\\mathrm{d}V' },
      { label: '面积元 dS', latex: '\\mathrm{d}S' },
      { label: '弧长元 ds', latex: '\\mathrm{d}s' },
    ],
  },
  {
    title: '坐标变换与 Jacobian',
    items: [
      {
        label: '极坐标 (r,θ)',
        latex:
          '\\iint_{D^{\\prime}} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,\\mathrm{d}r\\mathrm{d}\\theta',
      },
      {
        label: '柱坐标 (ρ,θ,z)',
        latex:
          '\\iiint_{\\Omega^{\\prime}} f(\\rho\\cos\\theta,\\rho\\sin\\theta,z)\\,\\rho\\,\\mathrm{d}\\rho\\mathrm{d}\\theta\\mathrm{d}z',
      },
      {
        label: '球坐标 (r,φ,θ)',
        latex:
          '\\iiint_{\\Omega^{\\prime}} F(r,\\varphi,\\theta)\\,r^{2}\\sin\\varphi\\,\\mathrm{d}r\\mathrm{d}\\varphi\\mathrm{d}\\theta',
      },
      { label: 'Jacobian 占位', latex: '\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|' },
      { label: '换元公式', latex: '\\iint_{D} f(x,y)\\,\\mathrm{d}x\\mathrm{d}y=\\iint_{D^{\\prime}} f(x(u,v),y(u,v))\\,|J|\\,\\mathrm{d}u\\mathrm{d}v' },
    ],
  },
  {
    title: '向量与场论',
    items: [
      { label: '梯度', latex: '\\nabla f' },
      { label: '散度', latex: '\\nabla\\cdot\\vec{F}' },
      { label: '旋度', latex: '\\nabla\\times\\vec{F}' },
      { label: 'Laplacian', latex: '\\nabla^{2} f' },
      { label: '偏导', latex: '\\frac{\\partial f}{\\partial x}' },
      { label: '混合偏导', latex: '\\frac{\\partial^{2} f}{\\partial x\\partial y}' },
      { label: '方向导数', latex: '\\frac{\\partial f}{\\partial \\vec{l}}' },
    ],
  },
  {
    title: '常用不等式与估计',
    items: [
      { label: '绝对值不等式', latex: '\\left|\\iint_{D} f\\,\\mathrm{d}\\sigma\\right|\\le \\iint_{D}|f|\\,\\mathrm{d}\\sigma' },
      { label: '估值定理', latex: 'm\\,\\sigma\\le \\iint_{D} f\\,\\mathrm{d}\\sigma\\le M\\,\\sigma' },
    ],
  },
];
