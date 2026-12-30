from sympy import symbols, solve

t = symbols("t", real=True)
x, y = 80 + 80*t, 80
gap = (x - 120)**2 + (y - 80)**2 - 20**2

print(gap.factor())
roots = solve(gap, t)
print([s for s in roots if 0 <= s <= 1])
