import os
import vtracer

src_dir = 'rec'
out_dir = os.path.join('rec', 'svg')
os.makedirs(out_dir, exist_ok=True)

# argumentos posicionais (binding com bug em kwargs nesta versao):
# image_path, out_path, colormode, hierarchical, mode, filter_speckle,
# color_precision, layer_difference, corner_threshold, length_threshold,
# max_iterations, splice_threshold, path_precision
for fname in sorted(os.listdir(src_dir)):
    if not fname.lower().endswith('.png'):
        continue
    src = os.path.join(src_dir, fname)
    dst = os.path.join(out_dir, os.path.splitext(fname)[0] + '.svg')
    vtracer.convert_image_to_svg_py(
        src, dst,
        'color',      # colormode
        'stacked',    # hierarchical
        'spline',     # mode
        4,            # filter_speckle
        8,            # color_precision (alto = captura melhor os gradientes)
        8,            # layer_difference (baixo = mais camadas de gradiente)
        60,           # corner_threshold
        4.0,          # length_threshold
        10,           # max_iterations
        45,           # splice_threshold
        3,            # path_precision
    )
    print(f'{fname} -> {dst} ({os.path.getsize(dst)} bytes)')

print('Concluido.')
