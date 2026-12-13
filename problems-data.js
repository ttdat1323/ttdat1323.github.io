// Dữ liệu trang Open Problems cho website Dat T. Tran
// Soạn mới hoặc chỉnh sửa bằng công cụ "Add Open Problem" ngay trên web, sau đó bấm Download problems-data.js để đẩy lên GitHub.

window.PROBLEMS_DATA = [
  {
    "id": "open-1797150252424",
    "title": "Eventually Stable Polynomial",
    "status": "Open",
    "date": "2026-12-13",
    "source": "https://arxiv.org/pdf/1902.09220",
    "tags": [
      "Arithmetic Dynamics",
      "Analytic Number Theory"
    ],
    "statement": "Let $\\mathbb{K}$ be a number field and let $f \\in \\mathbb{K}[X]$ be a polynomial of degree $d \\ge 2$. For each integer $n \\ge 1$, let $f^n$ denote the $n$-th iterate of $f$ under composition, defined recursively by $f^1 = f$ and $f^n = f \\circ f^{n-1}$ for $n \\ge 2$. We say that $f$ is **stable** (or **dynamically irreducible**) over $\\mathbb{K}$ if $f^n$ is irreducible in $\\mathbb{K}[X]$ for every $n \\ge 1$. More generally, $f$ is said to be **eventually stable** over $\\mathbb{K}$ if the number of irreducible factors of $f^n$ in $\\mathbb{K}[X]$, counted with multiplicity, is bounded independently of $n$; equivalently, there exist positive integers $N$ and $r$ such that $f^n$ decomposes into exactly $r$ irreducible factors in $\\mathbb{K}[X]$ (counted with multiplicity) for all $n \\ge N$.\n\nLet $f\\in \\mathbb{K}[X]$ and $\\alpha\\in \\mathbb{K}$. We say that $\\alpha$ is a pre-periodic point under $f$ if there exist integers $m,n$ such that $f^{(n)}(\\alpha)=f^{(m)}(\\alpha)$. In other words, $\\alpha$ is pre-periodic if the set $\\{f^{(n)}(\\alpha):n\\in \\mathbb{N}\\}$ is finite.\n\nWe have the following conjecture, which is quite easy :)) to stated.\n\n\\begin{conjecture}[Jones; Jones--Levy]\nLet $f(X) = aX^2 + bX + c \\in \\mathbb{Z}[X]$ with $a \\neq 0$. If $0$ is not a periodic point (in particular, if $0$ is not a preperiodic point) under $f$, then $f$ is eventually stable over $\\mathbb{Q}$.\n\\end{conjecture}\n---\nLet $f(X) = aX^2 + bX + c \\in \\mathbb{Z}[X]$ with $a \\neq 0$, and let $\\gamma = -\\frac{b}{2a}$ be its critical point. Define\n\\begin{align*}\n    c(f) = 4ac - b^2 + 2b \\in \\mathbb{Z}.\n\\end{align*}\nConjugating $f$ by the linear polynomial $\\phi(X) = aX + \\frac{b}{2}$ yields the monic polynomial\n\\begin{align*}\n    g(X) = (\\phi \\circ f \\circ \\phi^{-1})(X) = X^2 + \\frac{c(f)}{4},\n\\end{align*}\nwhich satisfies $\\phi(\\gamma) = 0$. Since conjugation preserves dynamical properties, the critical point $\\gamma$ is preperiodic under $f$ if and only if $0$ is preperiodic under $g$.\n\nWe claim that $0$ is preperiodic under $g$ (equivalently, $\\gamma$ is preperiodic under $f$) if and only if $c(f) \\in \\{0, -4, -8\\}$, corresponding to the three normalized forms\n\\begin{align*}\n    g(X) \\in \\{X^2,\\ X^2 - 1,\\ X^2 - 2\\}.\n\\end{align*}\nIndeed, write $d = \\frac{c(f)}{4} \\in \\frac{1}{4}\\mathbb{Z}$. If $4 \\nmid c(f)$, then the $2$-adic valuation satisfies $v_2(d) \\in \\{-1, -2\\}$, and an immediate induction using the strong triangle inequality gives $v_2(g^n(0)) = 2^{n-1} v_2(d)$ for all $n \\ge 1$; hence $0$ is wandering under $g$. Thus $0$ can be preperiodic only when $d \\in \\mathbb{Z}$. For $d \\ge 1$, the orbit $(g^n(0))_{n \\ge 1}$ is strictly increasing. For $d \\le -3$, we have $g^2(0) = d^2 + d > |d|$, and whenever $x > |d|$ we have $g(x) - x = x^2 - x - |d| > |d|(|d| - 2) > 0$, so $(g^n(0))_{n \\ge 2}$ is again strictly increasing. For the remaining cases $d \\in \\{0, -1, -2\\}$, the orbit of $0$ under $g$ is finite:\n\\begin{align*}\n    0 \\mapsto 0 \\quad (d = 0), \\qquad\n    0 \\mapsto -1 \\mapsto 0 \\quad (d = -1), \\qquad\n    0 \\mapsto -2 \\mapsto 2 \\mapsto 2 \\quad (d = -2).\n\\end{align*}\nEquivalently, $\\gamma$ is a wandering point of $f$ if and only if $c(f) \\notin \\{0, -4, -8\\}$.\n\n\nWe have the following table\n[[TABLE_1]]\n\n% Requires: \\usepackage{amsmath, amssymb, amsthm, hyperref}\n\n\\begin{proposition}\nLet $f(X) = aX^2 + bX + c \\in \\mathbb{Z}[X]$ with $a \\neq 0$ and $b$ even. If $0$ is not a periodic point under $f$, then $f$ is eventually stable over $\\mathbb{Q}$.\n\\end{proposition}\n\n\\begin{proof}\nWrite $b = 2k$ with $k \\in \\mathbb{Z}$, and consider the linear map $\\phi(X) = aX + k \\in \\mathbb{Q}[X]$. Conjugating $f$ by $\\phi$ gives\n\\begin{align*}\n    g(Y) = (\\phi \\circ f \\circ \\phi^{-1})(Y) = Y^2 + m \\in \\mathbb{Z}[Y],\n\\end{align*}\nwhere $m = \\frac{c(f)}{4} = ac - k^2 + k \\in \\mathbb{Z}$ and $c(f) = 4ac - b^2 + 2b$. For every integer $n \\ge 1$, the conjugation identity $\\phi(f^n(X)) = g^n(\\phi(X))$ yields\n\\begin{align*}\n    a f^n(X) = g^n(aX + k) - k.\n\\end{align*}\nSince the map $h(Y) \\mapsto h(aX + k)$ is a $\\mathbb{Q}$-algebra isomorphism from $\\mathbb{Q}[Y]$ to $\\mathbb{Q}[X]$ and $a \\in \\mathbb{Q}^\\times$, the polynomials $f^n(X)$ and $g^n(Y) - k$ have the same number of irreducible factors over $\\mathbb{Q}$ (counted with multiplicity) for all $n \\ge 1$. Moreover, because $0$ is not periodic under $f$, the point $k = \\phi(0)$ is not periodic under $g$.\n\nAs $g(Y) = Y^2 + m \\in \\mathbb{Z}[Y]$ is monic with integer coefficients, it has good reduction at the $2$-adic valuation $v_2$, with reduction modulo $2$ given by $\\tilde{g}(Y) = Y^2 + \\tilde{m} \\in \\mathbb{F}_2[Y]$. Applying Theorem~1.3 of \\href{https://arxiv.org/abs/1603.00673}{arXiv:1603.00673} at $v_2$, we conclude that the pair $(g, k)$ is eventually stable over $\\mathbb{Q}$, and therefore $f$ is eventually stable over $\\mathbb{Q}$.\n\\end{proof}\n\n\\begin{remark}\nWhen $b = 2k + 1$ is odd, we have $c(f) = 4(ac - k^2) + 1 \\equiv 1 \\pmod{4}$, so $v_2\\!\\left(\\frac{c(f)}{4}\\right) = -2 < 0$, and the conjugated polynomial $g(Y) = Y^2 + \\frac{c(f)}{4}$ has bad reduction at $v_2$. Directly on $f$, the reduction modulo $2$ either drops degree (when $2 \\mid a$) or equals $\\tilde{f}(X) = X^2 + X + \\tilde{c} \\in \\mathbb{F}_2[X]$ (when $2 \\nmid a$), which does not act bijectively on $\\mathbb{F}_2$ since $\\tilde{f}(0) = \\tilde{f}(1) = \\tilde{c}$. Consequently, *Theorem~1.3* of \\href{https://arxiv.org/abs/1603.00673}{arXiv:1603.00673} does not apply at $v_2$, and the eventual stability of $f(X) = aX^2 + bX + c \\in \\mathbb{Z}[X]$ with $b$ odd remains open in general.\n\\end{remark}",
    "remarks": "",
    "tables": {
      "TABLE_1": {
        "caption": "",
        "hasHeader": true,
        "rows": [
          [
            "$c(f)$",
            "$g$"
          ],
          [
            "$0$",
            "$X^2$"
          ],
          [
            "$-4$",
            "$X^2-1$"
          ],
          [
            "$-8$",
            "$X^2-2$"
          ]
        ]
      }
    }
  }
];
