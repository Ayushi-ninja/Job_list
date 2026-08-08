import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  ActivityIndicator,
  Text,
  StyleSheet,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import jobsData from "../data/jobs.json";
import { Job } from "../types/job";
import JobCard from "../components/JobCard";
import FilterChip from "../components/FilterChip";

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    h1b: false,
    remote: false,
    newGrad: false,
    salary120: false,
  });

  useEffect(() => {
    try {
      if (!Array.isArray(jobsData)) {
        throw new Error("Jobs data is not a list.");
      }
      setJobs(jobsData as Job[]);
    } catch {
      setError("Unable to load jobs.");
    } finally {
      setLoading(false);
    }
  }, []);

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    if (filters.h1b) {
      result = result.filter((job) => job.is_h1b_ok === true);
    }

    if (filters.remote) {
      // work_mode is missing on some records — skip those instead of crashing
      result = result.filter(
        (job) => job.work_mode?.toLowerCase() === "remote"
      );
    }

    if (filters.newGrad) {
      result = result.filter((job) => job.is_new_grad === true);
    }

    if (filters.salary120) {
      // Only include jobs with a known salary_min at/above the threshold
      result = result.filter(
        (job) =>
          typeof job.salary_min === "number" && job.salary_min >= 120000
      );
    }

    result.sort(
      (a, b) => (b.match_score ?? 0) - (a.match_score ?? 0)
    );

    return result;
  }, [jobs, filters]);

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.stateMessage}>Loading jobs...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorTitle}>Unable to load jobs</Text>
        <Text style={styles.stateMessage}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContainer}
          >
            <FilterChip
              title="H1B Sponsor"
              selected={filters.h1b}
              onPress={() => toggleFilter("h1b")}
            />
            <FilterChip
              title="Remote"
              selected={filters.remote}
              onPress={() => toggleFilter("remote")}
            />
            <FilterChip
              title="New Grad"
              selected={filters.newGrad}
              onPress={() => toggleFilter("newGrad")}
            />
            <FilterChip
              title="$120k+"
              selected={filters.salary120}
              onPress={() => toggleFilter("salary120")}
            />
          </ScrollView>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No jobs found</Text>
            <Text style={styles.stateMessage}>
              Try changing your filters.
            </Text>
          </View>
        }
        renderItem={({ item }) => <JobCard job={item} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    backgroundColor: "#F3F4F6",
  },

  filtersContainer: {
    paddingVertical: 12,
    paddingBottom: 18,
  },

  empty: {
    paddingVertical: 48,
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },

  stateMessage: {
    marginTop: 10,
    textAlign: "center",
    color: "#4B5563",
  },

  errorTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "red",
    marginBottom: 10,
  },
});
