# Feature Engineering

## `ml-feat-1.0.0` (`ml/scripts/train_and_evaluate.py`)
Combines word n-grams (`w:<token>`) with 3- and 4-character n-grams (`c3:`, `c4:`) weighted by sublinear TF-IDF (`1 + log(tf)` * smooth IDF) and L2 normalisation, helping capture Banglish spelling variations and Bangla suffixes.
