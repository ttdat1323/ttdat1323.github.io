// Dữ liệu trang Problems cho website Dat T. Tran
// Bạn có thể chỉnh sửa trực tiếp file này hoặc dùng công cụ "Add Problem (LaTeX Tool)" trên web rồi bấm "Download problems-data.js" để tải lên GitHub.

window.PROBLEMS_DATA = [
  {
    "id": "imo-2026-p1",
    "title": "IMO 2026 – Problem 1",
    "date": "2026-10-20",
    "source": "IMO 2026",
    "tags": ["Number Theory", "IMO 2026", "Invariants"],
    "statement": "There are $2026$ integers greater than $1$ written on a blackboard, not necessarily different. In a move Confucius chooses two integers $m > 1$ and $n > 1$ from different places on the blackboard and replaces these two integers with\n$$\\gcd(m,n) \\quad \\text{and} \\quad \\frac{\\lcm(m,n)}{\\gcd(m,n)}.$$\nHe continues to make moves while it is possible to do so.\n\n(a) Prove that, regardless of the choices of Confucius, after finitely many moves, exactly one integer $M$ on the blackboard is greater than $1$.\n(b) Prove that the value of $M$ does not depend on the choices of Confucius.",
    "hint": "For (a), track the pair $(N, \\sum \\Omega(x))$ lexicographically. For (b), examine $E_p = \\gcd(v_p(a_1), \\dots, v_p(a_{2026}))$ for each prime $p$.",
    "solution": "**Part (a).** Let $N$ be the number of integers strictly greater than $1$ on the board, and let $\\Omega(x)$ denote the total number of prime factors of $x$ counted with multiplicity.\n\n- If $\\gcd(m,n) = 1$, then the pair $(m,n)$ is replaced by $(1, mn)$, so $N$ strictly decreases by $1$.\n- If $\\gcd(m,n) > 1$, then $N$ does not increase, while\n$$\\Omega(\\gcd(m,n)) + \\Omega\\!\\left(\\frac{\\lcm(m,n)}{\\gcd(m,n)}\\right) = \\Omega(\\lcm(m,n)) = \\Omega(m) + \\Omega(n) - \\Omega(\\gcd(m,n)) < \\Omega(m) + \\Omega(n).$$\nHence the lexicographic pair $(N, \\sum \\Omega(x)) \\in \\Z_{\\ge 0}^2$ strictly decreases at every move, so the process terminates with $N = 1$.\n\n**Part (b).** Fix a prime $p$ and let $\\alpha = v_p(m)$, $\\beta = v_p(n)$. A move maps\n$$(\\alpha, \\beta) \\longmapsto (\\min(\\alpha, \\beta), |\\alpha - \\beta|).$$\nBy the Euclidean algorithm, $\\gcd(\\min(\\alpha, \\beta), |\\alpha - \\beta|) = \\gcd(\\alpha, \\beta)$. Therefore $E_p = \\gcd(v_p(a_1), \\dots, v_p(a_{2026}))$ is invariant, uniquely determining $M = \\prod_p p^{E_p}$."
  },
  {
    "id": "simon-marais-2025-p5",
    "title": "Average Number of Eigenvectors over $\\Z/p\\Z$",
    "date": "2026-10-20",
    "source": "Simon Marais 2025",
    "tags": ["Linear Algebra", "Combinatorics", "Finite Fields"],
    "statement": "Let $p$ be a prime number. Given a square matrix $M$ with entries in $\\Z/p\\Z$, an eigenvector of $M$ is a non-zero vector $v \\in (\\Z/p\\Z)^n$ such that $Mv = \\lambda v$ for some $\\lambda \\in \\Z/p\\Z$.\n\nFor each positive integer $n$, determine the average number of eigenvectors of an $n \\times n$ matrix with entries in $\\Z/p\\Z$.",
    "hint": "Double count the set $\\mathcal{S} = \\{(M, v) : M \\in M_n(\\Z/p\\Z),\\; v \\ne 0,\\; \\exists \\lambda,\\; Mv = \\lambda v\\}$ by fixing $v$ first.",
    "solution": "Let $N(M)$ be the number of non-zero eigenvectors of $M \\in M_n(\\Z/p\\Z)$. We compute\n$$A = \\frac{1}{p^{n^2}} \\sum_{M} N(M) = \\frac{|\\mathcal{S}|}{p^{n^2}},$$\nwhere $\\mathcal{S} = \\{(M, v) : v \\ne 0 \\text{ is an eigenvector of } M\\}$.\n\nFix a non-zero vector $v \\in (\\Z/p\\Z)^n$. Choosing a basis whose first vector is $v = e_1$, the condition $Mv = \\lambda v$ fixes the first column of $M$ to be $(\\lambda, 0, \\dots, 0)^T$. There are $p$ choices for $\\lambda$ and $p^{n^2 - n}$ choices for the remaining $n - 1$ columns.\n\nSince there are $p^n - 1$ non-zero vectors $v$, we obtain\n$$|\\mathcal{S}| = (p^n - 1) \\cdot p \\cdot p^{n^2 - n} = (p^n - 1)p^{n^2 - n + 1},$$\nand therefore the average number of eigenvectors is\n$$A = p - p^{1-n}.$$"
  }
];
