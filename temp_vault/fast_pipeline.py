#!/usr/bin/env python3
"""
Fast pipeline for GSE2034 bone relapse prediction.
"""

import os
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from sklearn.model_selection import StratifiedKFold, GridSearchCV
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler
from sklearn.feature_selection import SelectKBest, mutual_info_classif, VarianceThreshold
from sklearn.pipeline import Pipeline
from sklearn.metrics import roc_auc_score, balanced_accuracy_score, confusion_matrix, f1_score, roc_curve
import warnings
warnings.filterwarnings('ignore')
np.random.seed(42)

def load_series_matrix(filepath):
    with open(filepath, 'r') as f:
        lines = [line.rstrip() for line in f]

    header_line = None
    data_start = None
    for i, line in enumerate(lines):
        if line.startswith('!series_matrix_table_begin'):
            header_line = lines[i+1]
            data_start = i+2
            break

    header_parts = header_line.split('\t')
    sample_ids = [x.strip('"') for x in header_parts[1:]]

    gene_ids = []
    data_rows = []
    for i in range(data_start, len(lines)):
        line = lines[i]
        if line.startswith('!series_matrix_table_end'):
            break
        if not line or line.startswith('!'):
            continue
        parts = line.split('\t')
        if len(parts) < 2:
            continue
        gene_ids.append(parts[0].strip('"'))
        try:
            values = [float(x) for x in parts[1:]]
        except:
            values = [0.0] * len(sample_ids)
        data_rows.append(values)

    expr_df = pd.DataFrame(
        np.array(data_rows),
        index=gene_ids,
        columns=sample_ids
    ).T

    return expr_df

def extract_bone_relapse_labels(filepath, n_samples):
    with open(filepath, 'r') as f:
        lines = f.readlines()

    bone_relapse = []
    for line in lines:
        if line.startswith('!Sample_characteristics_ch1') and 'bone relapses' in line:
            parts = line.split('\t')
            for p in parts[1:]:
                p = p.strip().strip('"')
                if 'bone relapses (1=yes, 0=no)' in p:
                    val = p.split(':')[1].strip().split()[0]
                    bone_relapse.append(int(val))
                else:
                    bone_relapse.append(0)
            break

    if len(bone_relapse) != n_samples:
        if len(bone_relapse) < n_samples:
            bone_relapse.extend([0] * (n_samples - len(bone_relapse)))
        else:
            bone_relapse = bone_relapse[:n_samples]

    return np.array(bone_relapse)

def make_fast_pipeline(name):
    if name == 'LogReg':
        clf = LogisticRegression(penalty='l2', solver='liblinear',
                                class_weight='balanced', random_state=42)
        param = {
            'clf__C': [0.1, 1.0, 10.0],
            'selector__k': [50, 100],
        }
    elif name == 'RF':
        clf = RandomForestClassifier(class_weight='balanced',
                                   random_state=42, n_jobs=1)
        param = {
            'clf__n_estimators': [50, 100],
            'clf__max_depth': [5, 10, None],
            'selector__k': [50, 100],
        }
    else:  # SVM
        clf = SVC(kernel='rbf', class_weight='balanced',
                  probability=True, random_state=42)
        param = {
            'clf__C': [0.1, 1.0, 10.0],
            'clf__gamma': ['scale'],
            'selector__k': [50, 100],
        }

    return Pipeline([
        ('scaler', StandardScaler()),
        ('selector', SelectKBest(score_func=mutual_info_classif)),
        ('clf', clf)
    ]), param

def run_fast_cv(X, y, name, n_seeds=2):
    all_metrics = []
    all_true, all_prob = [], []

    for seed in [42, 123]:
        outer = StratifiedKFold(n_splits=3, shuffle=True, random_state=seed)
        inner = StratifiedKFold(n_splits=3, shuffle=True, random_state=seed)

        pipe, param = make_fast_pipeline(name)

        for fold, (tr_idx, te_idx) in enumerate(outer.split(X, y)):
            X_tr, X_te = X[tr_idx], X[te_idx]
            y_tr, y_te = y[tr_idx], y[te_idx]

            grid = GridSearchCV(pipe, param, cv=inner,
                              scoring='roc_auc', n_jobs=1, refit=True)
            grid.fit(X_tr, y_tr)

            prob = grid.predict_proba(X_te)[:, 1]
            pred = (prob >= 0.5).astype(int)

            tn, fp, fn, tp = confusion_matrix(y_te, pred).ravel()
            auc = roc_auc_score(y_te, prob)
            bacc = balanced_accuracy_score(y_te, pred)
            sens = tp / (tp + fn) if (tp + fn) > 0 else 0
            spec = tn / (tn + fp) if (tn + fp) > 0 else 0
            f1 = f1_score(y_te, pred, zero_division=0)

            all_metrics.append({
                'seed': seed, 'fold': fold,
                'auc': auc, 'balanced_accuracy': bacc,
                'sensitivity': sens, 'specificity': spec, 'f1': f1
            })
            all_true.extend(y_te)
            all_prob.extend(prob)

    summary = {}
    for k in ['auc', 'balanced_accuracy', 'sensitivity', 'specificity', 'f1']:
        vals = [m[k] for m in all_metrics]
        summary[f'{k}_mean'] = np.mean(vals)
        summary[f'{k}_std'] = np.std(vals)

    return {
        'metrics': all_metrics,
        'y_true': np.array(all_true),
        'y_prob': np.array(all_prob),
        'summary': summary
    }

def main():
    print("="*60)
    print("FAST GSE2034 Bone Relapse Prediction")
    print("="*60)

    # Load data
    expr_df = load_series_matrix(r'C:\Users\Vishwash\Downloads\GSE2034_series_matrix.txt')
    n_samples = len(expr_df)
    print(f"Loaded: {expr_df.shape[0]} samples x {expr_df.shape[1]} genes")

    # Extract bone relapse labels
    bone_relapse = extract_bone_relapse_labels(r'C:\Users\Vishwash\Downloads\GSE2034_series_matrix.txt', n_samples)
    print(f"Bone relapses from header: {bone_relapse.sum()}")

    # Prepare labels
    y = bone_relapse.copy()

    # Features
    X = expr_df.values.astype(float)
    print(f"Raw features: {X.shape[1]} genes")

    # Log2 transform
    X = np.log2(X + 1)

    # AGGRESSIVE pre-filtering: keep only top 1000 genes by variance
    print("Pre-filtering to top 1000 genes by variance...")
    variances = np.var(X, axis=0)
    top_1000_idx = np.argsort(variances)[::-1][:1000]
    X = X[:, top_1000_idx]
    print(f"Selected top {X.shape[1]} genes by variance")

    # Run CV
    results = {}
    for clf in ['LogReg', 'RF', 'SVM']:
        print(f"\nRunning {clf}...")
        res = run_fast_cv(X, y, clf)
        results[clf] = res
        s = res['summary']
        print(f"  {clf}: AUC={s['auc_mean']:.3f}±{s['auc_std']:.3f}")

    # Print summary
    print("\n" + "="*60)
    print("RESULTS (mean ± SD)")
    print("="*60)
    print(f"{'Classifier':<10}{'AUC':>10}{'BAC':>10}{'Sens':>9}{'Spec':>9}{'F1':>9}")
    for clf in ['LogReg', 'RF', 'SVM']:
        s = results[clf]['summary']
        print(f"{clf:<10}{s['auc_mean']:>10.3f}±{s['auc_std']:>8.3f}"
              f"{s['balanced_accuracy_mean']:>10.3f}±{s['balanced_accuracy_std']:>8.3f}"
              f"{s['sensitivity_mean']:>9.3f}±{s['sensitivity_std']:>8.3f}"
              f"{s['specificity_mean']:>9.3f}±{s['specificity_std']:>8.3f}"
              f"{s['f1_mean']:>9.3f}±{s['f1_std']:>8.3f}")

    print("\nNOTE: This is a fast approximation using only top 1000 genes.")
    print(f"      Main comparison: {y.sum()} bone relapse vs {len(y)-y.sum()} non-bone")
    print("      (Non-bone group includes both true relapse-free and other-site)")

if __name__ == '__main__':
    main()