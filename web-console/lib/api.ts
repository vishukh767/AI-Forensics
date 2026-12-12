import axios from 'axios';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8080';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface IngestResponse {
  status: string;
  case_id: string;
  filename: string;
  parsed_records?: number;
  hashes: {
    sha256: string;
    blake3: string;
  };
  ml_verdict?: string;
  bsa_status: string;
}

export interface CopilotCitation {
  target_artifact: string;
  action: string;
  timestamp_utc: string;
  source_type: string;
  cryptographic_hash_sha256: string;
}

export interface CopilotResponse {
  verdict: string;
  answer: string;
  citations: CopilotCitation[];
}

export interface CytoscapeGraph {
  nodes?: Array<{
    data: {
      id: string;
      label: string;
      type: string;
      risk_score?: number;
    };
  }>;
  edges?: Array<{
    data: {
      id: string;
      source: string;
      target: string;
      label: string;
      tactic?: string;
    };
  }>;
  elements?: Array<{
    data: {
      id: string;
      label?: string;
      type?: string;
      source?: string;
      target?: string;
      risk_score?: number;
    };
  }>;
}

export interface TimelineEvent {
  timestamp: string;
  source_type: string;
  host_id: string;
  category: string;
  actor: string;
  action: string;
  target: string;
  sha256: string;
  confidence: number;
  ml_score?: number;
  ml_tag?: string | null;
}

export interface TimelineResponse {
  case_id: string;
  total_events: number;
  events: TimelineEvent[];
}

export interface EvidenceArtifact {
  filename: string;
  source_type: string;
  investigator: string;
  sha256: string;
  blake3: string;
  size_bytes: number;
  ingested_at: string;
  ml_verdict?: string;
}

export interface ArtifactsResponse {
  case_id: string;
  total_artifacts: number;
  artifacts: EvidenceArtifact[];
}

export interface MerkleVerificationResponse {
  case_id: string;
  total_exhibits: number;
  merkle_root: string;
  leaf_hashes: string[];
  statutory_status: string;
  bsa_section: string;
}

export interface AssertionItem {
  claim: string;
  keywords: string[];
  expected: boolean;
}

export interface HypothesisResult {
  case_id: string;
  hypothesis_title: string;
  overall_verdict: string;
  confidence_score: string;
  evaluated_assertions: Array<{
    claim: string;
    status: string;
    evidence_count: number;
    confidence: number;
  }>;
  court_admissibility_notes: string;
}

export interface C2FlowMLResult {
  is_anomaly?: boolean;
  confidence_score?: number;
  threat_category?: string;
  attributions?: string[];
  verdict?: string;
  c2_probability?: number;
  threat_classification?: string;
  mitre_technique?: string | null;
}

export interface UPIFraudMLResult {
  is_fraud?: boolean;
  fraud_probability?: number;
  threat_category?: string;
  attributions?: string[];
  bsa_relevance?: string | null;
  verdict?: string;
  risk_rating?: string;
  confidence_score?: number;
  mitre_technique?: string | null;
}

export const fetchGraphData = async (caseId: string): Promise<CytoscapeGraph> => {
  const res = await apiClient.get<CytoscapeGraph>(`/api/v1/graph/${caseId}`);
  return res.data;
};

export const queryCopilot = async (caseId: string, query: string): Promise<CopilotResponse> => {
  const res = await apiClient.post<CopilotResponse>('/api/v1/copilot/query', {
    case_id: caseId,
    query: query,
  });
  return res.data;
};

export const fetchTimeline = async (caseId: string): Promise<TimelineResponse> => {
  const res = await apiClient.get<TimelineResponse>(`/api/v1/timeline/${caseId}`);
  return res.data;
};

export const fetchArtifacts = async (caseId: string): Promise<ArtifactsResponse> => {
  const res = await apiClient.get<ArtifactsResponse>(`/api/v1/evidence/artifacts/${caseId}`);
  return res.data;
};

export const fetchMerkleVerification = async (caseId: string): Promise<MerkleVerificationResponse> => {
  const res = await apiClient.get<MerkleVerificationResponse>(`/api/v1/evidence/merkle-verify/${caseId}`);
  return res.data;
};

export const loadSampleCase = async (caseId: string): Promise<any> => {
  const res = await apiClient.post(`/api/v1/sample/load/${caseId}`);
  return res.data;
};

export const evaluateHypothesis = async (
  caseId: string,
  title: string,
  assertions: AssertionItem[]
): Promise<HypothesisResult> => {
  const res = await apiClient.post<HypothesisResult>('/api/v1/hypothesis/evaluate', {
    case_id: caseId,
    theory_title: title,
    assertions: assertions,
  });
  return res.data;
};

export const classifyC2Flow = async (features?: Record<string, any>): Promise<C2FlowMLResult> => {
  const res = await apiClient.post<C2FlowMLResult>('/api/v1/ml/predict/c2-flow', features || {});
  const data = res.data;
  return {
    ...data,
    verdict: data.is_anomaly ? 'MALICIOUS_C2_BEACON' : 'BENIGN_TRAFFIC',
    c2_probability: data.confidence_score,
    threat_classification: data.threat_category,
  };
};

export const classifyUPIFraud = async (features?: Record<string, any>): Promise<UPIFraudMLResult> => {
  const res = await apiClient.post<UPIFraudMLResult>('/api/v1/ml/predict/upi-fraud', features || {});
  const data = res.data;
  return {
    ...data,
    verdict: data.is_fraud ? 'UNAUTHORIZED_MULE_TRANSFER' : 'BENIGN_TRANSFER',
    risk_rating: data.is_fraud ? 'CRITICAL' : 'LOW',
    confidence_score: data.fraud_probability,
    mitre_technique: 'T1565.001 (Financial Data Manipulation)',
  };
};

export const predictC2Flow = classifyC2Flow;
export const predictUPIFraud = classifyUPIFraud;