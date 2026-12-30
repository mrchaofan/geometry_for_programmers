w, h = 9, 121
photo = [[255] * w for _ in range(h)]
shift = [20 * (1 - (2*x/(w-1) - 1)**2) for x in range(w)]
for x, s in enumerate(shift):
    photo[round(80 + s)][x] = 0

def gray(x, y):
    if not 0 <= y <= h - 1:
        return 255
    j = int(y)
    f = y - j
    return (1-f)*photo[j][x] + f*photo[min(j+1, h-1)][x]

flat = [[round(gray(x, y+s)) for x, s in enumerate(shift)]
        for y in range(h)]
print(flat[80])
