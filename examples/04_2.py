import numpy as np

page = [(0, 0), (4, 0), (4, 3), (0, 3)]
photo = [(0, 0), (4, 0), (3, 1.5), (1, 1.5)]
rows, rhs = [], []
for (x, y), (u, v) in zip(page, photo):
    rows.append([x, y, 1, 0, 0, 0, -u*x, -u*y])
    rows.append([0, 0, 0, x, y, 1, -v*x, -v*y])
    rhs.extend([u, v])

params = np.linalg.solve(rows, rhs)
H = np.append(params, 1).reshape(3, 3)
U, V, W = H @ [2, 1.5, 1]
print(np.round([U/W, V/W], 4))  # [2. 1.]
