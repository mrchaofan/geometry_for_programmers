from math import sqrt

def quarter(t):
    a, b = 1 - t, t
    m = sqrt(2) * a * b
    d = a*a + m + b*b
    return (a*a + m) / d, (b*b + m) / d

points = [quarter(i / 100) for i in range(101)]
print(quarter(0.5))
print(max(abs(x*x + y*y - 1) for x, y in points) < 1e-14)
