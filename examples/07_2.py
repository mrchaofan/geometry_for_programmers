def sample(a, b, va, h, t):
    if h <= 0 or not 0 <= t <= 1:
        raise ValueError("检查时间间隔和段内进度")
    vb = tuple((y - x) / h for x, y in zip(a, b))
    s = 3*t**2 - 2*t**3
    u, v = t*(1-t)**2, t*t*(t-1)
    p = tuple((1-s)*x + s*y + h*(u*m + v*n)
              for x, y, m, n in zip(a, b, va, vb))
    return p, vb

a, b, c = (0, 0), (2, 2), (4, 1)
_, vb = sample(a, b, (0, 0), 1, 1)
print(vb)
print(sample(b, c, vb, 1, 0.5)[0])
