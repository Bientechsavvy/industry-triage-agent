import api, { route } from "@forge/api";
import { assess } from "./rules";

export const getOpenRequests = async (payload: { projectKey: string }) => {
  const key = String(payload.projectKey ?? "").trim();
  if (!/^[A-Za-z0-9_]+$/.test(key)) {
    return { error: "Invalid project key." };
  }
  const jql = `project = "${key}" AND statusCategory != Done ORDER BY created DESC`;
  const res = await api
    .asUser()
    .requestJira(route`/rest/api/3/search/jql?jql=${jql}&fields=summary,status&maxResults=20`);
  if (!res.ok) {
    return { error: `Jira returned status ${res.status}` };
  }
  const data = await res.json();
  return (data.issues ?? []).map((i: any) => ({
    key: i.key,
    summary: i.fields?.summary,
    status: i.fields?.status?.name,
  }));
};

export const assessRisk = async (payload: { summary: string; description?: string }) => {
  return assess(`${payload.summary} ${payload.description ?? ""}`);
};