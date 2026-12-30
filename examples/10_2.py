def influence(x, y, cx, cy, radius=2):
    u = ((x-cx)**2 + (y-cy)**2) / radius**2
    return max(0, 1-u)**3

def field(x, y, gap):
    centers = [(-gap/2, 0), (gap/2, 0)]
    return 0.6 - sum(influence(x, y, a, b) for a, b in centers)

for gap in [3, 2]:
    print(gap, round(field(0, 0, gap), 4))
