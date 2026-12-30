faces = [(0, 1, 2), (0, 2, 3)]
edges = {}
for face, (a, b, c) in enumerate(faces):
    for u, v, w in [(a, b, c), (b, c, a), (c, a, b)]:
        if (u, v) in edges:
            raise ValueError("同向半边重复，请检查绕序或多面共边")
        edges[u, v] = {"face": face, "next": (v, w)}

for u, v in edges:
    edges[u, v]["twin"] = (v, u) if (v, u) in edges else None

print(edges[2, 0])
print(sum(e["twin"] is None for e in edges.values()))
