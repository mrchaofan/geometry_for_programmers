import numpy as np

A = np.array([1., 1., 0.])
B = np.array([5., 1., 0.])
C = np.array([1., 4., 0.])
D = np.array([0., 0., -2.])

def pick(origin, direction, a, b, c):
    m = np.column_stack((b - a, c - a, -direction))
    try:
        u, v, t = np.linalg.solve(m, origin - a)
    except np.linalg.LinAlgError:
        return None
    if t < 0 or min(u, v, 1 - u - v) < -1e-10:
        return None
    return float(t), (origin + t * direction).tolist()

for eye in ([2, 2, 6], [4, 3, 6], [2, 2, -6]):
    print(pick(np.array(eye), D, A, B, C))
