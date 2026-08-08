import { View, Text, StyleSheet } from "react-native";
import { Job } from "../types/job";

type JobCardProps = {
  job: Job;
};

function formatMatchScore(score: number | null | undefined) {
  if (typeof score !== "number" || Number.isNaN(score)) {
    return "Match unavailable";
  }
  return `⭐ ${score} Match`;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{job.title || "Untitled Position"}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>AI Tailored</Text>
        </View>
      </View>

      <Text style={styles.company}>{job.company || "Unknown Company"}</Text>
      <Text style={styles.location}>
        {job.location || "Location not specified"}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.salary}>
          {job.salary || "Salary not disclosed"}
        </Text>
        <Text style={styles.match}>{formatMatchScore(job.match_score)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    width: "100%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 8,
  },

  title: {
    flex: 1,
    flexShrink: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  badge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    flexShrink: 0,
  },

  badgeText: {
    color: "#166534",
    fontWeight: "600",
    fontSize: 12,
  },

  company: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 4,
  },

  location: {
    color: "#6B7280",
    marginBottom: 12,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: 8,
  },

  salary: {
    flexShrink: 1,
    fontWeight: "600",
    color: "#2563EB",
  },

  match: {
    fontWeight: "700",
  },
});
