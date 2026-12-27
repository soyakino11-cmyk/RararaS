from pathlib import Path
import io,zipfile,hashlib
data=b''.join(p.read_bytes() for p in sorted(Path('art').glob('*.part')))
assert hashlib.sha256(data).hexdigest()=='6184e81deff7d631383240353a471c07ccbadbe76a9bd9a8fbcee62f39f58246'
with zipfile.ZipFile(io.BytesIO(data)) as z:z.extractall('public')
