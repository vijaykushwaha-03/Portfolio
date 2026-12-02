# Portfolio sentence encoder

The weights are a 64-dimensional, row-wise int8 projection of [minishlab/potion-base-8M](https://huggingface.co/minishlab/potion-base-8M/tree/bf8b056651a2c21b8d2565580b8569da283cab23), distributed under the MIT license. The model is optimized for English. This projection trades some retrieval accuracy for a smaller browser download.

To reproduce `encoder.js`, download `model.safetensors` and `tokenizer.json` from the linked revision into one directory, then run `python chat-service/prepare_encoder.py <directory>` from the repository root. The browser applies WordPiece tokenization, averages the token vectors, and normalizes the result for cosine similarity.
