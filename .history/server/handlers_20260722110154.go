package main

import (
	"encoding/json"
	"net/http"

	"rise/server/internal/models"
	"rise/server/internal/store"
)

var appStore = store.NewStore()

func registerRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/health", healthHandler)
	mux.HandleFunc("/api/auth/register", registerHandler)
	mux.HandleFunc("/api/habits", habitsHandler)
	mux.HandleFunc("/api/goals", goalsHandler)
}

func healthHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func registerHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}

	var input struct {
		Name  string `json:"name"`
		Email string `json:"email"`
	}
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	user := appStore.AddUser(store.NewUser(input.Name, input.Email))
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(user)
}

func habitsHandler(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(appStore.ListHabits())
	case http.MethodPost:
		var input struct {
			Name      string `json:"name"`
			Frequency string `json:"frequency"`
		}
		if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		habit := appStore.AddHabit(store.NewHabit(input.Name, input.Frequency))
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(habit)
	default:
		w.WriteHeader(http.StatusMethodNotAllowed)
	}
}

func goalsHandler(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(appStore.ListGoals())
	case http.MethodPost:
		var input struct {
			Title      string `json:"title"`
			TargetDate string `json:"targetDate"`
		}
		if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		goal := appStore.AddGoal(store.NewGoal(input.Title, input.TargetDate))
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(goal)
	default:
		w.WriteHeader(http.StatusMethodNotAllowed)
	}
}

func init() {
	appStore.AddHabit(models.Habit{ID: "habit-seed", Name: "Morning routine", Frequency: "Daily", Streak: 12})
	appStore.AddGoal(models.Goal{ID: "goal-seed", Title: "Read 24 books", TargetDate: "2026-12-31", Progress: 40})
}
