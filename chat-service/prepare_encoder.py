"""Build the self-hosted 64-dimensional int8 projection from pinned Model2Vec files."""
import array
import base64
import json
import struct
import sys
from pathlib import Path

source = Path(sys.argv[1])
vocab = json.loads((source / "tokenizer.json").read_bytes())["model"]["vocab"]
with (source / "model.safetensors").open("rb") as f:
    header = json.loads(f.read(struct.unpack("<Q", f.read(8))[0]))["embeddings"]
    count, width = header["shape"]
    assert header["dtype"] == "F32" and count == len(vocab) and width == 256
    encoded = bytearray()
    for _ in range(count):
        values = struct.unpack("<256f", f.read(width * 4))[:64]
        scale = max(map(abs, values)) / 127 or 1
        encoded.extend(struct.pack("<f", scale))
        encoded.extend(array.array("b", (round(v / scale) for v in values)).tobytes())

out = Path(__file__).resolve().parents[1] / "vendor" / "potion"
out.mkdir(parents=True, exist_ok=True)
payload = {"tokens": sorted(vocab, key=vocab.get), "weights": base64.b64encode(encoded).decode()}
(out / "encoder.js").write_text("// Quantized projection of minishlab/potion-base-8M (MIT).\n"
                                + "globalThis.portfolioEncoder = " + json.dumps(payload, separators=(",", ":"))
                                + ";\n", encoding="utf-8")
