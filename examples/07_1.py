from math import pi, sin

def approx_sin(x):
    u = (x / (pi / 2)) % 4
    t = 1 - abs(u % 2 - 1)
    r = pi / 2
    s = t * (r + t * ((3 - 2*r) + t * (r - 2)))
    return s if u < 2 else -s

angles = [i * pi / 400 for i in range(-800, 801)]
print(round(approx_sin(pi / 4), 6))
print(round(max(abs(approx_sin(x) - sin(x)) for x in angles), 6))
