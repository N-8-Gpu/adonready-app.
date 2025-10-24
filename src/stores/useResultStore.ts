"use client";

import { create } from "zustand";
import { getResult, getResults, InspectionResult, saveResult } from "../lib/db";
import { useNotificationStore } from "./useNotificationStore";

interface ResultState {
  results: InspectionResult[];
  loadResults: () => void;
  getById: (id: string) => InspectionResult | undefined;
  addResult: (result: InspectionResult) => void;
}

export const useResultStore = create<ResultState>((set, get) => ({
  results: [],
  loadResults: () => {
    set({ results: getResults() });
  },
  getById: (id) => getResult(id),
  addResult: (result) => {
    saveResult(result);
    set({ results: getResults() });
    useNotificationStore.getState().addNotification({
      id: `result-${result.id}`,
      title: "Result saved",
      message: result.description,
      level: "success"
    });
  }
}));
