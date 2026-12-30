def surface(u, v):
    q = u*u + v*v
    if q > 1:
        raise ValueError("点在参数圆盘外")
    k = 0.5 + 8*(1-q)**2
    return (k*u, k*v, 3*(1-q))

handles = [(surface(-0.5, 0), (0, 0, 0)),
           (surface(0.5, 0), (0, 0, -0.6))]

def field(p):
    weighted = [0.0] * 3
    total = 0.0
    for center, delta in handles:
        d2 = sum((a-b)**2 for a, b in zip(p, center))
        if d2 == 0:
            return delta
        for j in range(3):
            weighted[j] += delta[j] / d2
        total += 1 / d2
    return [c / total for c in weighted]

def bend(u, v):
    p = surface(u, v)
    t = min(1, max(0, p[2]-1))
    fade = t*t*(3-2*t)
    return tuple(a + fade*b for a, b in zip(p, field(p)))

for u in (-0.5, 0, 0.5, 1):
    print(bend(u, 0))
