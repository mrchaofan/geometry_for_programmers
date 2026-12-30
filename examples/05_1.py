import sympy as sp

t = sp.symbols("t", real=True)
p = sp.Matrix([2 * sp.cos(t / 2), 2 * sp.sin(t / 2)])
v = p.diff(t)
print(v)
print(tuple(v.subs(t, 0)))
print(sp.simplify(v.dot(v)))
