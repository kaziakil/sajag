# Multilingual Model Evaluation

## Transformer Deferral (`DEC-054`)
XLM-RoBERTa / BanglaBERT transformer fine-tuning is **deferred** because: (1) only 36 synthetic samples exist today, which is insufficient to fine-tune transformers without severe overfitting, and (2) Vercel serverless functions cannot host multi-hundred-MB transformer weights (`DEC-008` Cloud Run FastAPI service deferred).
