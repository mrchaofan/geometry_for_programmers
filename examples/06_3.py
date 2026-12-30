samples = [(1, 13), (2, 13), (3, 17)]
w = [x*(4-x) for x, y in samples]
d = [y - (10 + 2*x) for x, y in samples]
c = sum(a*b for a, b in zip(w, d)) / sum(a*a for a in w)

def level(x):
    return 10 + 2*x + c*x*(4-x)

print([round(level(t), 3) for t in (0, 1.5, 4)])
