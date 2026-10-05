import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8080';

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
  nodes: Array<{
    data: {
      id: string;
      label: string;
      type: string;
    };
  }>;
  edges: Array<{
    data: {
      id: string;
      source: string;
      target: string;
      label: string;
      tactic?: string;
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
}

export interface TimelineResponse {
  case_id: string;
  total_events: number;
  events: TimelineEvent[];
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

export const evaluateHypothesis = async (
  caseId: string,
  title: string,
  assertions: AssertionItem[]
): Promise<HypothesisResult> => {
  const res = await apiClient.post<HypothesisResult>('/api/v1/analytics/hypothesis', {
    case_id: caseId,
    theory_title: title,
    assertions: assertions,
  });
  return res.data;
};