from math import hypot

pixels = {(x, y) for y in range(5) for x in range(5)
          if abs(x-2) + abs(y-2) <= 2}
edges = set()
for x, y in pixels:
    v = [(x, y), (x+1, y), (x+1, y+1), (x, y+1)]
    for a, b in zip(v, v[1:] + v[:1]):
        if (b, a) in edges:
            edges.remove((b, a))
        else:
            edges.add((a, b))

nxt = dict(edges)
assert len(nxt) == len(edges)
start = p = min(nxt)
dist = []
while p in nxt:
    q = nxt.pop(p)
    x, y = (p[0]+q[0])/2, (p[1]+q[1])/2
    dist.append(hypot(x-2.5, y-2.5))
    p = q
assert p == start and not nxt
r = sum(dist) / len(dist)
print(len(dist), round(max(abs(d-r) for d in dist), 3))
print(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 5">'
      f'<circle cx="2.5" cy="2.5" r="{r:.4f}"/></svg>')
