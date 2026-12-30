from math import dist, hypot

a, b = (1, 0), (0, 1)
h = dist(a, b) / 3
p = (a[0] - h*a[1], a[1] + h*a[0])
q = (b[0] + h*b[1], b[1] - h*b[0])

line = [(x + y) / 2 for x, y in zip(a, b)]
curve = [(x + 3*u + 3*v + y) / 8 for x, u, v, y in zip(a, p, q, b)]
for mid in (line, curve):
    print(round(abs(hypot(*mid) - 1), 6))
