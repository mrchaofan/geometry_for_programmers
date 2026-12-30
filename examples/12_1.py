stamp = {(0, 0, 0), (1, 0, 0), (-1, 0, 0), (0, 1, 0),
         (0, -1, 0), (0, 0, 1), (0, 0, -1)}

def around(p):
    x, y, z = p
    return {(x+i, y+j, z+k) for i, j, k in stamp}

raw = around((3, 3, 3)) | {(8, 8, 8)}
core = {p for p in raw if around(p) <= raw}
clean = {q for p in core for q in around(p)}
print(len(raw), len(core), len(clean))
print(clean == around((3, 3, 3)))
