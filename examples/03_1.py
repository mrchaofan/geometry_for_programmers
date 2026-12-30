def locate(y=4.0, tol=1e-8, limit=100):
    for k in range(1, limit + 1):
        x = (8 - y) / 2
        y = (7 - x) / 2
        error = max(abs(2*x + y - 8), abs(x + 2*y - 7))
        if error < tol:
            return k, x, y
    raise RuntimeError("已达迭代上限，请检查方程与更新顺序")

print(locate())
